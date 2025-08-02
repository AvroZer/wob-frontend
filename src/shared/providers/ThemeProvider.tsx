"use client";

import {
	ThemeProvider as NextThemesProvider,
	type ThemeProviderProps,
	useTheme,
} from "next-themes";

const ThemeProvider = ({ children, ...props }: ThemeProviderProps) => {
	return (
		<NextThemesProvider
			defaultTheme="light"
			enableSystem
			storageKey="wob-theme"
			{...props}
		>
			{children}
		</NextThemesProvider>
	);
};

export { ThemeProvider, useTheme };
