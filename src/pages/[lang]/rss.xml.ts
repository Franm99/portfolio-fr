import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, entrySlug } from '@/content/helpers';
import { langStaticPaths, localePath, useTranslations } from '@/i18n/utils';
import type { Lang } from '@/i18n/ui';

export const getStaticPaths = langStaticPaths;

export async function GET(context: APIContext) {
  const lang = context.params.lang as Lang;
  const t = useTranslations(lang);
  const posts = (await getPosts(lang)).filter((p) => !p.data.draft);
  return rss({
    title: `${t('site.title')} · ${t('blog.title')}`,
    description: t('site.description'),
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      link: localePath(lang, `blog/${entrySlug(p.id)}/`),
    })),
    customData: `<language>${lang}</language>`,
  });
}
