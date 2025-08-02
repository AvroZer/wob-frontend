import type { TypeBaseColor } from "@/shared/constants";

export interface ConfigStore {
	theme: TypeBaseColor
	setTheme: (theme: TypeBaseColor) => void
}
