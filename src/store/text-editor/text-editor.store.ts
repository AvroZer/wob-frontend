import { create } from "zustand";
import type { TextEditorState } from "./text-editor.types";

export const useTextEditorStore = create<TextEditorState>((set) => ({
	editor: null,
	setEditor: (editor) => set({ editor }),
}));
