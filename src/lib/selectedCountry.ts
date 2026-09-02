import Cookies from "js-cookie";

export const SELECTED_COUNTRY_KEY = "selectedCountry";

/**
 * Cookie-backed store for the currently selected country.
 * Stored as a cookie so it is readable on both the server and the browser.
 * Safe to extend with its own helpers; used by the logout flow and available
 * for any screen that needs the current country.
 */
export function getSelectedCountry(): string | null {
  return Cookies.get(SELECTED_COUNTRY_KEY) ?? null;
}

export function setSelectedCountry(country: string): void {
  Cookies.set(SELECTED_COUNTRY_KEY, country, { path: "/" });
}

export function removeSelectedCountry(): void {
  Cookies.remove(SELECTED_COUNTRY_KEY, { path: "/" });
}
