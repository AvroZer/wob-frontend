import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { AuthStore } from "./auth.types";

export const useAuthStore = create(
	persist<AuthStore>(
		set => ({
			theme: false,
			setTheme: (value: boolean) =>
				set({ theme: value }),
		}),
		{
			name: "auth",
			storage: createJSONStorage(() => localStorage),
		}
	)
);
