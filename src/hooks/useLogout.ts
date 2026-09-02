"use client";

import { useCallback } from "react";
import { signOut as nextAuthSignOut } from "next-auth/react";
import Cookies from "js-cookie";
import { useLogout as useLogoutMutation } from "@/services/AuthenticateService";
import { DEFAULT_COUNTRY } from "@/constants/landing";
import {
  getSelectedCountry,
  removeSelectedCountry,
} from "@/lib/selectedCountry";

const AUTH_COOKIES = ["access_token", "token", "refresh_token", "is_verified"];

function clearAuthCookies() {
  AUTH_COOKIES.forEach((name) => Cookies.remove(name));
}

/**
 * Derives the post-logout callback URL: /selected-country/<country>.
 * Resolution order:
 *   1. The selected-country cookie (set when the user picks a country).
 *   2. The current URL path (e.g. /selected-country/nigeria).
 *   3. The app default country (Nigeria).
 */
function getLogoutCallbackUrl(): string {
  const fromCookie = getSelectedCountry();
  if (fromCookie) {
    return `/selected-country/${fromCookie}`;
  }

  if (typeof window !== "undefined") {
    const match = window.location.pathname.match(
      /^\/selected-country\/([^/]+)/
    );
    if (match?.[1]) {
      return `/selected-country/${match[1]}`;
    }
  }

  return `/selected-country/${DEFAULT_COUNTRY}`;
}

/**
 * Handles logging the user out for both authentication flows:
 * - Credentials: invalidates the backend token via the logout endpoint.
 * - Google provider: clears the NextAuth session (which also ends the OAuth session).
 *
 * In both cases the local auth cookies are cleared and the user is redirected
 * to the currently selected country (falling back to the default country).
 */
export function useLogout() {
  const { mutateAsync: logoutEndpoint } = useLogoutMutation();

  const logout = useCallback(
    async () => {
      // Best-effort call to the backend to invalidate the API token. Even for
      // Google-authenticated sessions (no backend token present) this is safe
      // to attempt and its failure should not block the local logout.
      try {
        await logoutEndpoint({ body: null });
      } catch {
        // ignore backend errors; the session must still be cleared locally
      }

      // Resolve the redirect before clearing the selected-country cookie,
      // since the cookie is the primary source for the target country.
      const callbackUrl = getLogoutCallbackUrl();

      clearAuthCookies();
      removeSelectedCountry();

      await nextAuthSignOut({ callbackUrl, redirect: true });
    },
    [logoutEndpoint]
  );

  return { logout };
}
