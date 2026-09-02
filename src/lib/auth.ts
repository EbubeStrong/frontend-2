import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        firstName: { label: "First Name", type: "text" },
        lastName: { label: "Last Name", type: "text" },
        id: { label: "ID", type: "text" },
      },

      authorize: async (credentials) => {
        if (credentials?.email) {
          return {
            id: (credentials.id as string) || (credentials.email as string),
            email: credentials.email as string,
            name: `${credentials.firstName ?? ""} ${
              credentials.lastName ?? ""
            }`.trim(),
          };
        }

        return null;
      },
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],

  secret: process.env.NEXTAUTH_SECRET,

  session: {
    strategy: "jwt",
    maxAge: 7 * 24 * 60 * 60,
  },

  pages: {
    signIn: "/auth/login",
    error: "/auth/login",
  },

  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id;
        const credentialUser = user as unknown as Record<string, unknown>;
        token.firstName = (credentialUser.firstName as string) ?? "";
        token.lastName = (credentialUser.lastName as string) ?? "";
      }

      if (account) {
        token.provider = account.provider;
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.firstName = token.firstName as string;
        session.user.lastName = token.lastName as string;
        session.user.gender = token.gender as string;
        session.user.provider = token.provider as string;
      }

      return session;
    },
  },
});
