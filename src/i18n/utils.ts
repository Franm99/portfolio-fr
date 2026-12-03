import { getRelativeLocaleUrl } from 'astro:i18n';
import { defaultLang, langs, ui, type Lang, type UiKey } from './ui';

export function isLang(value: string | undefined): value is Lang {
  return !!value && (langs as string[]).includes(value);
}

export function getLangFromUrl(url: URL): Lang {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const [, lang] = url.pathname.slice(base.length).split('/');
  return isLang(lang) ? lang : defaultLang;
}

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

/** URL relativa con base y prefijo de idioma, p. ej. localePath('en', 'blog/') */
export function localePath(lang: Lang, path = ''): string {
  return getRelativeLocaleUrl(lang, path);
}

/** Misma página en otro idioma: cambia solo el segmento de idioma. */
export function switchLangPath(url: URL, target: Lang): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const rest = url.pathname.slice(base.length).split('/').slice(2).join('/');
  return localePath(target, rest);
}

export function formatDate(date: Date, lang: Lang): string {
  return date.toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/** Rutas estáticas para páginas bajo /[lang]/ */
export function langStaticPaths() {
  return langs.map((lang) => ({ params: { lang } }));
}
