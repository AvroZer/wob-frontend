"use client";

import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useEffect } from "react";
import ImageResize from "tiptap-extension-resize-image";
import { useTextEditorStore } from "@/store";
import { Toolbar } from "./Toolbar";

interface TextEditorProps {
	value: string;
	onChange: (e: unknown) => void;
}

export function TextEditor({ value, onChange }: TextEditorProps) {
	const { setEditor } = useTextEditorStore();

	const editor = useEditor({
		onCreate({ editor }) {
			setEditor(editor);
		},
		onDestroy() {
			setEditor(null);
		},
		onUpdate({ editor }) {
			onChange(editor.getHTML());
			setEditor(editor);
		},
		onSelectionUpdate({ editor }) {
			setEditor(editor);
		},
		onTransaction({ editor }) {
			setEditor(editor);
		},
		onFocus({ editor }) {
			setEditor(editor);
		},
		onBlur({ editor }) {
			setEditor(editor);
		},
		onContentError({ editor }) {
			setEditor(editor);
		},
		extensions: [
			StarterKit,
			Image,
			ImageResize,
			Underline,
			Link.configure({
				openOnClick: false,
				autolink: true,
				defaultProtocol: "https",
			}),
			TextAlign.configure({
				types: ["heading", "paragraph"],
			}),
		],
		content: value || "",
		editorProps: {
			attributes: {
				class: "rounded-md rounded-t-none border border-input border-t-0 p-3 shadow-xs outline-hidden duration-200 focus:border-ring/70 focus:ring-4 focus:ring-ring/20",
			},
		},
		immediatelyRender: false,
	});

	useEffect(() => {
		if (editor && value !== editor.getHTML()) {
			editor.commands.setContent(value || "");
		}
	}, [editor, value]);

	return (
		<div>
			<Toolbar />
			<EditorContent editor={editor} />
		</div>
	);
}
