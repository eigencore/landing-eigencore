import { en } from "./en";
import { es } from "./es";

export type Lang = "en" | "es";

export const languages = {
  en: "EN",
  es: "ES",
} as const;

export const defaultLang: Lang = "en";

const translations = { en, es };

/** Normaliza Astro.currentLocale (puede venir undefined) al tipo Lang. */
export function getLang(currentLocale: string | undefined): Lang {
  return currentLocale === "es" ? "es" : defaultLang;
}

export function useTranslations(lang: Lang) {
  return translations[lang];
}
