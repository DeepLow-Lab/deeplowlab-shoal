import { useMemo } from "react";

import { en, type Translation } from "./en";
import { fr } from "./fr";
import { useLocale } from "./LocaleProvider";
import { SUPPORTED_LOCALES, type Locale } from "./detect";

const translationModules = import.meta.glob("./*.ts", { eager: true });

const translations = Object.fromEntries(
  Object.entries(translationModules)
    .map(([path, module]) => {
      const locale = path.split("/").pop()?.replace(/\.ts$/, "") as Locale | undefined;
      if (!locale || !SUPPORTED_LOCALES.includes(locale)) return null;

      const dictionary = (module as Record<string, Translation>)[locale];
      return dictionary ? [locale, dictionary] : null;
    })
    .filter((entry): entry is [Locale, Translation] => entry !== null),
) as Record<Locale, Translation>;

if (translations.en == null) translations.en = en;
if (translations.fr == null) translations.fr = fr;

export function useT() {
  const locale = useLocale();
  return useMemo(() => translations[locale], [locale]);
}

export { en, fr };
export type { Translation };
