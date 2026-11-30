import { siteConfig } from '../config/site';
import type { Lang, TranslationKey } from './ui';
import { ui } from './ui';

export function useTranslations(locale: Lang) {
  return function t(key: TranslationKey) {
    return ui[locale][key] || ui[siteConfig.defaultLocale][key];
  };
}

export function getLocaleISOString(locale: string): string {
  const localeToISO: Record<string, string> = {
    en: "en-GB",
    cy: "cy-GB",
  };

  return localeToISO[locale] ?? locale;
}