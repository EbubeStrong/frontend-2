import axios from "axios";
import type { PersistMode } from "@/types/auth";

// const PERSIST: "session" | "local" | "none" = "session";
const AT_KEY = "auth.accessToken";
const RT_KEY = "auth.refreshToken";

const tokenMemoryCache = { accessToken: null as string | null, refreshToken: null as string | null };

const PERSIST: PersistMode =
  (process.env.NEXT_PUBLIC_AUTH_PERSIST as PersistMode) ?? "session";

const isBrowser = () => typeof window !== "undefined";

const store = (): Storage | null => {
  if (!isBrowser() || PERSIST === "none") return null;

  try {
    return PERSIST === "local" ? localStorage : sessionStorage;
  } catch {
    return null;
  }
};

export function getAccessToken(): string | null {
  if (tokenMemoryCache.accessToken) return tokenMemoryCache.accessToken;
  const storedTokenValue = store()?.getItem(AT_KEY) ?? null;
  tokenMemoryCache.accessToken = storedTokenValue;
  return storedTokenValue;
}
export function getRefreshToken(): string | null {
  if (tokenMemoryCache.refreshToken) return tokenMemoryCache.refreshToken;
  const storedRefreshTokenValue = store()?.getItem(RT_KEY) ?? null;
  tokenMemoryCache.refreshToken = storedRefreshTokenValue;
  return storedRefreshTokenValue;
}
export function setAccessToken(tokenValue: string | null) {
  tokenMemoryCache.accessToken = tokenValue;
  const storage = store(); if (!storage) return;
  if (tokenValue) storage.setItem(AT_KEY, tokenValue); else storage.removeItem(AT_KEY);
}
export function setRefreshToken(tokenValue: string | null) {
  tokenMemoryCache.refreshToken = tokenValue;
  const storage = store(); if (!storage) return;
  if (tokenValue) storage.setItem(RT_KEY, tokenValue); else storage.removeItem(RT_KEY);
}
export function clearTokens() {
  setAccessToken(null);
  setRefreshToken(null);
}

/** Refresh by calling your backend directly with Axios */
export async function runRefreshToken(): Promise<string | null> {
  const baseURL = process.env.NEXT_PUBLIC_API_URL!;
  const client = axios.create({
    baseURL,
    withCredentials: false, // allow cookie-based refresh if used
    headers: { "Content-Type": "application/json" },
  });

  const refreshToken = getRefreshToken();

  try {
    const refreshResponse = await client.post<{ accessToken?: string; refreshToken?: string }>(
      "/auth/refresh",
      refreshToken ? { refreshToken } : undefined
    );
    const newAccessToken = refreshResponse.data?.accessToken ?? null;
    const newRefreshToken = refreshResponse.data?.refreshToken ?? null;
    if (newAccessToken) setAccessToken(newAccessToken);
    if (typeof newRefreshToken === "string") setRefreshToken(newRefreshToken);
    return newAccessToken;
  } catch {
    clearTokens();
    return null;
  }
}
