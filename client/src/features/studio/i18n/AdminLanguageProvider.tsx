import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { getAdminLanguage, saveAdminLanguage } from "./config";

import { ADMIN_TRANSLATIONS, type AdminTranslationKey } from "./translations";

import { isAdminLanguage, type AdminLanguage } from "./types";

interface AdminLanguageContextValue {
  language: AdminLanguage;

  setLanguage: (language: AdminLanguage) => void;

  t: (key: AdminTranslationKey) => string;
}

const AdminLanguageContext = createContext<AdminLanguageContextValue | null>(
  null,
);

interface AdminLanguageProviderProps {
  children: ReactNode;
}

export function AdminLanguageProvider({
  children,
}: AdminLanguageProviderProps) {
  const [language, updateLanguage] = useState<AdminLanguage>(getAdminLanguage);

  const setLanguage = useCallback((nextLanguage: AdminLanguage) => {
    if (!isAdminLanguage(nextLanguage)) {
      return;
    }

    updateLanguage(nextLanguage);
    saveAdminLanguage(nextLanguage);
  }, []);

  const t = useCallback(
    (key: AdminTranslationKey): string => {
      return ADMIN_TRANSLATIONS[language][key];
    },
    [language],
  );

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t,
    }),
    [language, setLanguage, t],
  );

  return (
    <AdminLanguageContext.Provider value={value}>
      {children}
    </AdminLanguageContext.Provider>
  );
}

export function useAdminLanguage(): AdminLanguageContextValue {
  const context = useContext(AdminLanguageContext);

  if (!context) {
    throw new Error(
      "useAdminLanguage must be used within AdminLanguageProvider",
    );
  }

  return context;
}
