import cy from './translations/cy';
import en from './translations/en';

export const ui = { en, cy } as const;

// for giving a type to the astr current locale
export type Lang = keyof typeof ui;

export const i18nGetStaticPaths = () => {
  return [
    { params: { locale: undefined } }, // English
    { params: { locale: "cy" } },
  ];
}

export function useTranslations(locale: Lang) {
  return ui[locale];
}

export function getLocaleISOString(locale: string): string {
  const localeToISO: Record<string, string> = {
    en: "en-GB",
    cy: "cy-GB",
  };

  return localeToISO[locale] ?? locale;
}