"use client";
import { useEffect } from "react";
import { useConfig } from "@/hooks";

export function ColorSwitcher() {
	const { theme } = useConfig();

	useEffect(() => {
		for (const className of document.body.classList) {
			if (className.match(/^theme.*/)) {
				document.body.classList.remove(className);
			}
		}

		if (theme) {
			document.body.classList.add(`theme-${theme}`);
		}
	}, [theme]);

	return null;
}
