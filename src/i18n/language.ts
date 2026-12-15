export type Language = 'en' | 'es';

export const LANGUAGE_KEY = 'rg_construction:lang';
export const THEME_KEY = 'rg_construction:theme';

/** The language currently shown. Set on <html data-lang> by Layout.astro before the page draws. */
export const readLanguage = (): Language => (document.documentElement.dataset.lang === 'es' ? 'es' : 'en');
