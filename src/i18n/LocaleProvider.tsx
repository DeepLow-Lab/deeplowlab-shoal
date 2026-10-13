import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";

import { setLocalePreference, type Locale } from "./detect";

const LocaleContext = createContext<Locale>("en");

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  useEffect(() => {
    setLocalePreference(locale);
  }, [locale]);

  const value = useMemo(() => locale, [locale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}
