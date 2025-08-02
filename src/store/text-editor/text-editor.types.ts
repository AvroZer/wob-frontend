import type { Editor } from "@tiptap/react";

export interface TextEditorState {
	editor: Editor | null;
	setEditor: (editor: Editor | null) => void;
}
