import { Form, ToggleCard } from "@/components/ui";
import { ChangeThemeSchema, type TypeChangeThemeSchema } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTheme } from "next-themes";
import { Controller, useForm } from "react-hook-form";

export function ChangeThemeForm() {
	const { theme, setTheme } = useTheme();

	const { control, setValue } = useForm<TypeChangeThemeSchema>({
		resolver: zodResolver(ChangeThemeSchema),
		values: {
			theme: theme === "dark" ? "dark" : "light",
		},
	});

	function onChange(value: boolean) {
		const newTheme = value ? "dark" : "light";

		setTheme(newTheme);
		setValue("theme", newTheme);
	}

	return (
		<Form>
			<Controller
				control={control}
				name="theme"
				render={({ field }) => (
					<ToggleCard
						heading="Смена темы"
						description="Вы можете выбрать тёмную или светлую тему для интерфейса сайта"
						value={field.value === "dark"}
						onChange={onChange}
					/>
				)}
			/>
		</Form>
	);
}
