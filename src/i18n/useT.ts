import { useSyncExternalStore } from 'react';
import { en, type Messages } from './en';
import { es } from './es';
import { readLanguage, type Language } from './language';

const MESSAGES: Record<Language, Messages> = { en, es };

const subscribe = (onChange: () => void) => {
	const observer = new MutationObserver(onChange);
	observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });
	return () => observer.disconnect();
};

/**
 * Follows the header's language button, which lives outside React and sets `data-lang` on <html>.
 * Islands are server-rendered in English; the server snapshot keeps hydration matching, then React switches if needed.
 */
export const useLanguage = (): Language => useSyncExternalStore(subscribe, readLanguage, () => 'en');

/** The current language's text, e.g. `t.form.name`. Re-renders when the language changes. */
export const useT = (): { t: Messages; language: Language } => {
	const language = useLanguage();
	return { t: MESSAGES[language], language };
};
