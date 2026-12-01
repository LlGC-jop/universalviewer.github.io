import type { Locale } from '@config/site';
import { siteConfig } from '@config/site';
import type { Lang } from "@i18n/utils";
import { getCollection, type CollectionEntry, type DataEntryMap } from 'astro:content';

export async function getLocalisedBlogPosts(locale: Locale) {
  const posts = await getAllBlogPosts();
  const groupedPosts = groupBlogPosts(posts);
  const localisedPosts = localiseBlogPosts(locale, groupedPosts);

  return localisedPosts;
}

export async function getAllBlogPosts() {
  const posts = (await getCollection("blog")).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  );

  return posts;
}

// groups blog posts by their filename i.e. the path after their locale dir name
function groupBlogPosts(posts: CollectionEntry<"blog">[]) {
  const grouped = Object.groupBy(posts, (post) =>
    post.id.split("/").slice(1).join("/")
  );

  return grouped;
}

// to be run after grouping
// goes through all posts and gets the one where its id start with the locale
// if not found, tries for an en one (assuming en is the default)
function localiseBlogPosts(locale: Locale, posts: Partial<Record<string, CollectionEntry<"blog">[]>>) {
  const localisedPosts = Object.values(posts)
    .map((groupedPosts) => {
      if (!groupedPosts) return null;

      return (
        groupedPosts.find((post) => post.id.startsWith(`${locale}/`)) ??
        groupedPosts.find((post) =>
          post.id.startsWith(`${siteConfig.defaultLocale}/`)
        )
      );
    })
    .filter((post): post is CollectionEntry<"blog"> => post !== undefined)
    .filter(Boolean);

  return localisedPosts;
}

export function getPostLocale(id: string) {
  return id.split("/")[0];
}

export function getPostSlug(id: string) {
  return id.split("/").slice(1).join("/");
}