import { isAdminLanguage, type AdminLanguage } from "./types";

export const DEFAULT_ADMIN_LANGUAGE: AdminLanguage = "ru";

export const ADMIN_LANGUAGE_STORAGE_KEY = "veronika-violin.admin.language";

export const ADMIN_LANGUAGE_LABELS: Record<AdminLanguage, string> = {
  ru: "Русский",
  en: "English",
  de: "Deutsch",
};

export function getAdminLanguage(): AdminLanguage {
  try {
    if (typeof window === "undefined") {
      return DEFAULT_ADMIN_LANGUAGE;
    }

    const savedLanguage = window.localStorage.getItem(
      ADMIN_LANGUAGE_STORAGE_KEY,
    );

    return isAdminLanguage(savedLanguage)
      ? savedLanguage
      : DEFAULT_ADMIN_LANGUAGE;
  } catch {
    return DEFAULT_ADMIN_LANGUAGE;
  }
}

export function saveAdminLanguage(language: AdminLanguage): void {
  try {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(ADMIN_LANGUAGE_STORAGE_KEY, language);
    }
  } catch {
    // Keep language switching available
    // when browser storage is unavailable.
  }
}
