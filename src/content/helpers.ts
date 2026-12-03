import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '@/i18n/ui';

export const entryLang = (id: string) => id.split('/')[0] as Lang;
export const entrySlug = (id: string) => id.split('/').slice(1).join('/');

const visible = (draft: boolean) => import.meta.env.DEV || !draft;

export async function getPosts(lang: Lang): Promise<CollectionEntry<'blog'>[]> {
  const posts = await getCollection(
    'blog',
    ({ id, data }) => entryLang(id) === lang && visible(data.draft),
  );
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getProjects(lang: Lang): Promise<CollectionEntry<'projects'>[]> {
  const projects = await getCollection(
    'projects',
    ({ id, data }) => entryLang(id) === lang && visible(data.draft),
  );
  return projects.sort((a, b) => a.data.order - b.data.order);
}

/** Busca la traducción de una entrada por translationKey. */
export async function getTranslation<C extends 'blog' | 'projects'>(
  collection: C,
  entry: CollectionEntry<C>,
  target: Lang,
) {
  const key = entry.data.translationKey;
  if (!key) return undefined;
  const all = await getCollection(collection);
  return all.find((e) => entryLang(e.id) === target && e.data.translationKey === key);
}
