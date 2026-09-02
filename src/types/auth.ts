// ==================== Request Signup ====================
export type RequestSignup = rootsnroutes.Request<
  null,
  null,
  {
    email: string;
  }
>;

export type RequestSignupResponse = rootsnroutes.Response<null>;

// ==================== Verify Signup ====================
export type VerifySignupRequest = rootsnroutes.Request<
  null,
  {
    email: string;
    token: string;
  },
  null
>;

export type VerifySignupResponse = rootsnroutes.Response<null>;

// ==================== Complete Signup ====================
export type CompleteSignupRequest = rootsnroutes.Request<
  null,
  null,
  {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    gender: string;
    confirmPassword: string;
  }
>;

export type TravellerProfile = {
  user_id: string;
  first_name: string;
  last_name: string;
  dob: string | null;
  gender: string;
  phone: string | null;
  nationality: string;
  profile_image: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  created_at: string;
  updated_at: string;
};

export type User = {
  id: string;
  email: string;
  password: string;
  email_verified: boolean;
  status: string;
  failed_logins: number;
  last_login_at: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  traveller_profile?: TravellerProfile;
};

export type CompleteSignupResponse = rootsnroutes.Response<User>;

// ==================== Request Login ====================
export type RequestLoginRequest = rootsnroutes.Request<
  null,
  null,
  {
    email: string;
  }
>;

export type RequestLoginResponse = rootsnroutes.Response<{
  User: User;
}>;

// ==================== Verify Login ====================
export type VerifyLoginRequest = rootsnroutes.Request<
  null,
  {
    email: string;
    token: string;
  },
  null
>;

export type VerifyLoginResponse = rootsnroutes.Response<null>;

// ==================== Login (Email + Password) ====================
export type LoginRequest = rootsnroutes.Request<
  null,
  null,
  {
    email: string;
    password: string;
  }
>;

export type LoginResponse = rootsnroutes.Response<{
  User: User;
  token: string;
}>;

// ==================== Forgot Password ====================
export type ForgotPasswordRequest = rootsnroutes.Request<
  null,
  null,
  {
    email: string;
  }
>;

export type ForgotPasswordResponse = rootsnroutes.Response<null>;

// ==================== Reset Password ====================
export type ResetPasswordRequest = rootsnroutes.Request<
  null,
  null,
  {
    email: string;
    token: string;
    newPassword: string;
  }
>;

export type ResetPasswordResponse = rootsnroutes.Response<null>;

// ==================== Logout ====================
export type LogoutRequest = rootsnroutes.Request<null, null, null>;

export type LogoutResponse = rootsnroutes.Response<null>;

// ===== AUTH LAYOUT PROPS =====

export type AuthFormLayoutProps = Readonly<
  React.PropsWithChildren<{
    heading: React.ReactNode;
  }>
>;

export type AuthFormMotionProps = {
  children: React.ReactNode;
};

export type AuthLayoutProps = Readonly<React.PropsWithChildren>;

export interface DelayedFallbackProps {
  children: React.ReactNode;
  delay?: number;
}

// ===== VERIFY EMAIL =====

export type VerifyEmailType = "signup" | "login";

export interface VerifyEmailContentProps {
  type: VerifyEmailType;
}

// ===== AUTH TOKENS =====

export type PersistMode = "none" | "local" | "session";
