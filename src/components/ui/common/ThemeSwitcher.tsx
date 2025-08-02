"use client";

import { IconDeviceDesktop2, IconMoon, IconSun } from "@intentui/icons";
import { useTheme } from "next-themes";
import type { ComponentProps } from "react";
import { Button } from "ui";

export function ThemeSwitcher({
	intent = "outline",
	...props
}: ComponentProps<typeof Button>) {
	const { theme, setTheme } = useTheme();

	const toggleTheme = () => {
		const nextTheme =
			theme === "light" ? "dark" : theme === "dark" ? "system" : "light";
		setTheme(nextTheme);
	};

	return (
		<Button
			intent={intent}
			size="sq-md"
			aria-label="Сменить тему"
			onPress={toggleTheme}
			{...props}
		>
			{theme === "light" ? (
				<IconSun />
			) : theme === "dark" ? (
				<IconMoon />
			) : (
				<IconDeviceDesktop2 />
			)}
		</Button>
	);
}
