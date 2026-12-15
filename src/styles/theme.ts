import { createTheme, Modal, type MantineColorsTuple } from '@mantine/core';
import { BRAND } from './brand';

// Matches --color-accent in global.css. Filled buttons use shade 7 in both modes so white text stays readable
const terracotta: MantineColorsTuple = [
	'#fcf1ec',
	'#f6e0d5',
	'#edbfa9',
	'#e39c7a',
	'#da7e53',
	'#e07a4f',
	'#c9622f',
	'#b4532a',
	'#9a4522',
	'#80381b',
];

// Matches the dark tokens in global.css so inputs and popups blend in
const dark: MantineColorsTuple = [
	'#e8e6e3',
	'#c4c2bf',
	'#9aa0a6',
	'#6b7076',
	'#3a3e43',
	'#2a2d31',
	'#1b1d20',
	'#131416',
	'#0f1012',
	'#0b0c0d',
];

// Matches --color-button in global.css (shade 5). Dark text on it, like the business card
const gold: MantineColorsTuple = [
	'#fbf7ea',
	'#f4ebcd',
	'#e9d79f',
	'#dfc577',
	'#d6b75c',
	'#c9a24a',
	'#b8902f',
	'#9c7a26',
	'#806420',
	'#654f19',
];

// Navy version of `dark`, matching the navy-gold dark tokens in global.css
const navy: MantineColorsTuple = [
	'#e6e9ef',
	'#c3cad6',
	'#9aa6bd',
	'#6b7891',
	'#3a4866',
	'#22304d',
	'#121d33',
	'#0b1324',
	'#08101f',
	'#050b16',
];

const brandOptions = {
	'navy-gold': { primaryColor: 'gold', primaryShade: 5, dark: navy, black: '#0f1b33' },
	terracotta: { primaryColor: 'terracotta', primaryShade: 7, dark, black: '#000000' },
} as const;

const brand = brandOptions[BRAND];

export const theme = createTheme({
	primaryColor: brand.primaryColor,
	primaryShade: { light: brand.primaryShade, dark: brand.primaryShade },
	colors: { terracotta, gold, dark: brand.dark },
	black: brand.black,
	// Picks dark or light text on filled buttons, so gold buttons get navy text
	autoContrast: true,
	fontFamily: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
	headings: { fontFamily: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif" },
	defaultRadius: 'md',
	// Mantine defaults buttons to the arrow cursor; use the hand like the rest of the site
	cursorType: 'pointer',
	respectReducedMotion: true,
	components: {
		Modal: Modal.extend({ defaultProps: { transitionProps: { transition: 'pop', duration: 200 } } }),
	},
});
