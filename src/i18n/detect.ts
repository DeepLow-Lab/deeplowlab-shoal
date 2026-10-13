import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";

export const SUPPORTED_LOCALES = ["en", "fr"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE_NAME = "dlb_locale";

const LANGUAGE_ALIASES: Record<string, Locale> = {
  fr: "fr",
  ht: "fr",
  en: "en",
};

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "fr";
}

export function getLocaleFromPathname(pathname: string): Locale | null {
  const segment = pathname.split("/").filter(Boolean)[0];
  return isLocale(segment) ? segment : null;
}

export function mapLanguageTag(languageTag: string | null | undefined): Locale {
  const normalized = languageTag?.toLowerCase().split("-")[0] ?? "";
  return LANGUAGE_ALIASES[normalized] ?? DEFAULT_LOCALE;
}

export function readCookie(cookieHeader: string | null | undefined, name: string): string | null {
  if (!cookieHeader) return null;

  for (const part of cookieHeader.split(";")) {
    const [rawKey, ...rest] = part.trim().split("=");
    if (rawKey === name) {
      return rest.join("=");
    }
  }

  return null;
}

export function parseAcceptLanguage(header: string | null | undefined): Locale | null {
  if (!header) return null;

  for (const entry of header.split(",")) {
    const tag = entry.trim().split(";")[0];
    if (!tag) continue;

    const mapped = mapLanguageTag(tag);
    if (mapped === "fr" || mapped === "en") {
      return mapped;
    }
  }

  return null;
}

export function detectLocaleFromClient(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;

  const stored = window.localStorage.getItem(LOCALE_COOKIE_NAME);
  if (isLocale(stored)) return stored;

  const cookieMatch = document.cookie
    .split(";")
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith(`${LOCALE_COOKIE_NAME}=`));

  if (cookieMatch) {
    const value = cookieMatch.split("=").slice(1).join("=");
    if (isLocale(value)) return value;
  }

  const browserLanguages = [...navigator.languages, navigator.language];
  for (const language of browserLanguages) {
    const mapped = mapLanguageTag(language);
    if (mapped === "fr" || mapped === "en") return mapped;
  }

  return DEFAULT_LOCALE;
}

export function setLocalePreference(locale: Locale) {
  if (typeof document === "undefined") return;

  const maxAge = 60 * 60 * 24 * 365;
  document.cookie = `${LOCALE_COOKIE_NAME}=${locale}; Path=/; Max-Age=${maxAge}; SameSite=Lax`;
  window.localStorage.setItem(LOCALE_COOKIE_NAME, locale);
}

export function getLocalizedPathname(pathname: string, locale: Locale) {
  const parts = pathname.split("/").filter(Boolean);

  if (parts.length === 0) {
    return `/${locale}`;
  }

  if (isLocale(parts[0])) {
    parts[0] = locale;
    return `/${parts.join("/")}`;
  }

  return `/${locale}/${parts.join("/")}`;
}

export const getPreferredLocale = createServerFn({ method: "GET" }).handler(async () => {
  const cookieHeader = getRequestHeader("cookie");
  const acceptLanguage = getRequestHeader("accept-language");

  const cookieLocale = readCookie(cookieHeader, LOCALE_COOKIE_NAME);
  if (isLocale(cookieLocale)) {
    return cookieLocale;
  }

  return parseAcceptLanguage(acceptLanguage) ?? DEFAULT_LOCALE;
});
