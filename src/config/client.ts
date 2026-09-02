// import { STORAGE_KEYS } from "@/utils/roles-enum";
import axios, { AxiosResponse } from "axios";
import Cookies from "js-cookie";
import { GetServerSidePropsContext } from "next";

// Define a client object with the API instance
const options = {
  baseURL: process.env.NEXT_PUBLIC_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    "Cache-Control": "no-cache",
    Accept: "application/json",
    Pragma: "no-cache",
  },
  transformResponse: [(response: AxiosResponse) => response],
  timeout: 60000,
  maxRedirects: 0,
  withCredentials: false,
};

const client = axios.create(options);

let serverSideContext = <GetServerSidePropsContext>{};

export const setCookieContext = (newContext: GetServerSidePropsContext) => {
  serverSideContext = newContext;
};

const FALLBACK_ERROR = "An unknown error occurred, please try again.";

const safeJsonParse = (raw: unknown): unknown => {
  if (raw === undefined || raw === null || typeof raw === "object") {
    return raw;
  }

  if (typeof raw === "string" && raw.trim() !== "") {
    try {
      return JSON.parse(raw);
    } catch {
      return raw;
    }
  }

  return raw;
};

const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  if (typeof error === "string" && error.trim() !== "") {
    return error;
  }

  if (error && typeof error === "object") {
    const message = (error as { message?: unknown }).message;
    if (typeof message === "string" && message.trim() !== "") {
      return message;
    }
  }

  return FALLBACK_ERROR;
};

const toErrorMessage = (raw: unknown): string => {
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    const looksLikeMarkup = /<\/?[a-z][^>]*>/i.test(trimmed);
    if (trimmed.length > 0 && trimmed.length <= 200 && !looksLikeMarkup) {
      return trimmed;
    }
    return FALLBACK_ERROR;
  }

  return getErrorMessage(raw);
};

// Add a request interceptor
client.interceptors.request.use(
  function (config) {
    // Do something before request is sent
    // Check server-side cookies first, then client-side
    const token =
      serverSideContext?.req?.cookies?.token || Cookies.get("token");

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Remove JSON content-type if sending FormData
    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"];
    }

    return config;
  },
  function (error) {
    // Do something with request error
    const errorResponse = safeJsonParse(error?.response?.data);

    return Promise.reject(new Error(getErrorMessage(errorResponse)));
  }
);

// Add a response interceptor
client.interceptors.response.use(
  function (response: AxiosResponse) {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data
    try {
      return JSON.parse(response.data);
    } catch {
      return response.data;
    }
  },
  function (error) {
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error
    const originalRequest = error.config;

    if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
      return handleAuthError(error);
    }

    if (axios.isCancel(error) || error?.code === "ERR_CANCELED") {
      return Promise.reject(error);
    }

    if (!error.response) {
      return Promise.reject(
        new Error(
          "We are unable to connect to the server. Please check your internet connection."
        )
      );
    }

    const errorResponse = safeJsonParse(error.response?.data);

    return Promise.reject(new Error(toErrorMessage(errorResponse)));
  }
);

export default client;

const handleAuthError = (error: unknown) => {
  if (typeof window === "undefined") {
    if (serverSideContext?.res) {
      serverSideContext?.res?.setHeader("Set-Cookie", [
        "access_token=; Max-Age=0; Path=/;",
        "token=; Max-Age=0; Path=/;",
        "refresh_token=; Max-Age=0; Path=/;",
        "is_verified=; Max-Age=0; Path=/;",
      ]);
      serverSideContext?.res?.writeHead(302, { Location: "/" });
      serverSideContext?.res?.end();
    }
  } else {
    Cookies.remove("access_token");
    Cookies.remove("token");
    Cookies.remove("refresh_token");
    Cookies.remove("is_verified");
  }

  return Promise.reject(error);
};
