export const ADMIN_LANGUAGES = ["ru", "en", "de"] as const;

export type AdminLanguage = (typeof ADMIN_LANGUAGES)[number];

export function isAdminLanguage(value: unknown): value is AdminLanguage {
  return (
    typeof value === "string" &&
    ADMIN_LANGUAGES.some((language) => language === value)
  );
}
