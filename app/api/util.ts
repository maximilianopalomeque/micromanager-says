import { phrases, type Lang } from "../phrases";

/** Normalizes any locale-ish string ("en", "en-US", "es-AR"…) to "es" | "en". */
export function normalizeLang(input: string | null | undefined): Lang {
  const value = (input ?? "").trim().toLowerCase();
  return value.startsWith("en") ? "en" : "es";
}

/** Picks a random phrase for the given language. */
export function randomPhrase(lang: Lang): string {
  const list = phrases[lang];
  return list[Math.floor(Math.random() * list.length)];
}

export const SITE_URL = "https://micromanager-says.vercel.app";
