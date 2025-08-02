import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { TypeBaseColor } from "@/shared/constants";
import type { ConfigStore } from './config.types';

export const configStore = create(
	persist<ConfigStore>(
		set => ({
			theme: 'blue',
			setTheme: (theme: TypeBaseColor) => set({ theme })
		}),
		{
			name: 'config',
			storage: createJSONStorage(() => localStorage)
		}
	)
)
