import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface User {
    id: string;
    email: string;
    firstName?: string;
    lastName?: string;
    gender?: string;
  }

  interface Session {
    user: {
      id: string;
      email?: string;
      name?: string;
      firstName?: string;
      lastName?: string;
      gender?: string;
      provider?: string;
    } & DefaultSession["user"];

    emailVerified?: boolean;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    email_verified?: boolean;
    firstName?: string;
    lastName?: string;
    gender?: string;
    provider?: string;
  }
}
