import { create } from "zustand";
import type { ModalStore } from "./modal.types";

export const useModalStore = create<ModalStore>((set, get) => ({
	modals: {
		ARCHIVE: false,
		BOOK: false,
		GALLERY: false,
	},
	openModal: (id) =>
		set((state) => ({
			modals: { ...state.modals, [id]: true },
		})),
	closeModal: (id) =>
		set((state) => ({
			modals: { ...state.modals, [id]: false },
		})),
	isOpen: (id) => !!get().modals[id],
}));
