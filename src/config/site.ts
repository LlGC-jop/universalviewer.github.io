export const siteConfig = {
  locales: ["en", "cy"],
  defaultLocale: "en",
  blog: {
    postsPerPage: 2,
  },
} as const;

export type Locale = (typeof siteConfig.locales)[number];