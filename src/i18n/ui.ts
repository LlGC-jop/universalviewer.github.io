import { siteConfig } from '../config/site';
import cy from './cy';
import en from './en';

export const ui = { en, cy } as const;

// for giving a type to the astr current locale
export type Lang = keyof typeof ui;
export type TranslationKey = keyof typeof ui[typeof siteConfig.defaultLocale];

export const i18nGetStaticPaths = () => {
    return [
        { params: { locale: undefined } }, // English
        { params: { locale: "cy" } },
    ];
}
