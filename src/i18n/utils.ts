import { translations, type Lang, type TranslationSchema } from './translations';

export function getTranslations(lang: Lang): TranslationSchema {
  return translations[lang];
}

export function getLocalizedPath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'en') {
    return clean;
  }
  return clean === '/' ? '/hu/' : `/hu${clean}`;
}

export function getAlternateUrl(currentPath: string, targetLang: Lang): string {
  const stripped = currentPath.replace(/^\/hu(?=\/|$)/, '') || '/';
  const normalized = stripped === '' ? '/' : stripped;
  if (targetLang === 'en') {
    return normalized;
  }
  return normalized === '/' ? '/hu/' : `/hu${normalized}`;
}
