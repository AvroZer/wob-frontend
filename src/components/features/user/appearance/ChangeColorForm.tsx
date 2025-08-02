import { IconCheck } from "@intentui/icons";
import type { CSSProperties } from "react";
import { CardContainer } from "@/components/ui";
import { useConfig } from "@/hooks";
import { BASE_COLORS } from "@/shared/constants";

export function ChangeColorForm() {
	const config = useConfig();

	return (
		<CardContainer
			heading="Цвет акцента"
			description="Выберите цвет акцента для интерфейса"
			rightContent={
				<div className="grid grid-cols-4 gap-2 md:grid-cols-8">
					{BASE_COLORS.map((theme) => {
						const isActive = config.theme === theme.name;

						return (
							// biome-ignore lint/a11y/useButtonType: <explanation>
							<button
								key={theme.name}
								onClick={() => config.setTheme(theme.name)}
								style={
									{
										"--theme-primary": `oklch(${theme.color})`,
									} as CSSProperties
								}
							>
								<span className="-translate-x-1 flex size-9 shrink-0 items-center justify-center rounded-lg bg-[var(--theme-primary)] hover:border-2 hover:border-fg">
									{isActive && (
										<IconCheck className="size-5 text-white" />
									)}
								</span>
							</button>
						);
					})}
				</div>
			}
		/>
	);
}
