import client from "@/config/client";
import {
  CompleteSignupRequest,
  CompleteSignupResponse,
  ForgotPasswordRequest,
  ForgotPasswordResponse,
  LoginRequest,
  LoginResponse,
  LogoutRequest,
  LogoutResponse,
  RequestLoginRequest,
  RequestLoginResponse,
  RequestSignup,
  RequestSignupResponse,
  ResetPasswordRequest,
  ResetPasswordResponse,
  VerifyLoginRequest,
  VerifyLoginResponse,
  VerifySignupRequest,
  VerifySignupResponse,
} from "@/types/auth";
import { useMutation, UseMutationResult } from "@tanstack/react-query";

// ==================== Request Signup ====================
export const useRequestSignup = (): UseMutationResult<
  RequestSignupResponse["data"],
  unknown,
  RequestSignup,
  unknown
> => {
  return useMutation({
    mutationFn: async (payload: RequestSignup) => {
      const response = await client.post<RequestSignupResponse["data"]>(
        "/api/v1/auth/request-signup",
        payload.body
      );
      return response.data;
    },
  });
};

// ==================== Verify Signup ====================
export const useVerifySignup = (): UseMutationResult<
  VerifySignupResponse["data"],
  unknown,
  VerifySignupRequest,
  unknown
> => {
  return useMutation({
    mutationFn: async (payload: VerifySignupRequest) => {
      const response = await client.get<VerifySignupResponse["data"]>(
        "/api/v1/auth/verify-signup",
        { params: payload.query }
      );
      return response.data;
    },
  });
};

// ==================== Complete Signup ====================
export const useCompleteSignup = (): UseMutationResult<
  CompleteSignupResponse["data"],
  unknown,
  CompleteSignupRequest,
  unknown
> => {
  return useMutation({
    mutationFn: async (payload: CompleteSignupRequest) => {
      const response = await client.post<CompleteSignupResponse["data"]>(
        "/api/v1/auth/complete-signup",
        payload.body
      );
      return response.data;
    },
  });
};

// ==================== Request Login ====================
export const useRequestLogin = (): UseMutationResult<
  RequestLoginResponse["data"],
  unknown,
  RequestLoginRequest,
  unknown
> => {
  return useMutation({
    mutationFn: async (payload: RequestLoginRequest) => {
      const response = await client.post<RequestLoginResponse["data"]>(
        "/api/v1/auth/request-login",
        payload.body
      );
      return response.data;
    },
  });
};

// ==================== Verify Login ====================
export const useVerifyLogin = (): UseMutationResult<
  VerifyLoginResponse["data"],
  unknown,
  VerifyLoginRequest,
  unknown
> => {
  return useMutation({
    mutationFn: async (payload: VerifyLoginRequest) => {
      const response = await client.get<VerifyLoginResponse["data"]>(
        "/api/v1/auth/verify-login",
        { params: payload.query }
      );
      return response.data;
    },
  });
};

// ==================== Login (Email + Password) ====================
export const useLogin = (): UseMutationResult<
  LoginResponse["data"],
  unknown,
  LoginRequest,
  unknown
> => {
  return useMutation({
    mutationFn: async (payload: LoginRequest) => {
      const response = await client.post<LoginResponse["data"]>(
        "/api/v1/auth/login",
        payload.body
      );
      return response.data;
    },
  });
};

// ==================== Forgot Password ====================
export const useForgotPassword = (): UseMutationResult<
  ForgotPasswordResponse["data"],
  unknown,
  ForgotPasswordRequest,
  unknown
> => {
  return useMutation({
    mutationFn: async (payload: ForgotPasswordRequest) => {
      const response = await client.post<ForgotPasswordResponse["data"]>(
        "/api/v1/auth/forgot-password",
        payload.body
      );
      return response.data;
    },
  });
};

// ==================== Reset Password ====================
export const useResetPassword = (): UseMutationResult<
  ResetPasswordResponse["data"],
  unknown,
  ResetPasswordRequest,
  unknown
> => {
  return useMutation({
    mutationFn: async (payload: ResetPasswordRequest) => {
      const response = await client.post<ResetPasswordResponse["data"]>(
        "/api/v1/auth/reset-password",
        payload.body
      );
      return response.data;
    },
  });
};

// ==================== Logout ====================
export const useLogout = (): UseMutationResult<
  LogoutResponse["data"],
  unknown,
  LogoutRequest,
  unknown
> => {
  return useMutation({
    mutationFn: async (payload: LogoutRequest) => {
      const response = await client.post<LogoutResponse["data"]>(
        "/api/v1/auth/logout",
        payload?.body ?? {}
      );
      return response.data;
    },
  });
};
