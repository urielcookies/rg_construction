/**
 * Site color scheme. 'navy-gold' matches the new business card; switch to 'terracotta' to go back.
 * Drives `data-brand` on <html> (CSS tokens in global.css) and the Mantine theme (theme.ts).
 */
export type Brand = 'navy-gold' | 'terracotta';

export const BRAND: Brand = 'navy-gold';

/** Browser UI color on phones (address bar) */
export const THEME_COLOR: Record<Brand, string> = {
	'navy-gold': '#0f1b33',
	terracotta: '#b4532a',
};
