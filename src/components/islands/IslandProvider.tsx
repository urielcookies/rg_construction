// Mantine's stylesheets load from styles/mantineBase (first import in each island), kept in one ordered file
import '../../styles/motion.css';
import '../../styles/islands.css';
import { MantineProvider } from '@mantine/core';
import { useSyncExternalStore, type ReactNode } from 'react';
import { theme } from '../../styles/theme';

type ColorScheme = 'light' | 'dark';

const readTheme = (): ColorScheme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

const subscribe = (onChange: () => void) => {
	const observer = new MutationObserver(onChange);
	observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
	return () => observer.disconnect();
};

/** Wrap every React island in this — Astro islands don't share React context. Follows the header's theme toggle. */
const IslandProvider = ({ children }: { children: ReactNode }) => {
	const colorScheme = useSyncExternalStore(subscribe, readTheme, (): ColorScheme => 'light');

	return (
		<MantineProvider theme={theme} forceColorScheme={colorScheme}>
			{children}
		</MantineProvider>
	);
};

export default IslandProvider;
