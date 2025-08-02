import type { ChainedCommands, Editor } from "@tiptap/react";
import type { JSX } from "react";
import {
	LuAlignCenter,
	LuAlignJustify,
	LuAlignLeft,
	LuAlignRight,
	LuBold,
	LuItalic,
	LuList,
	LuListOrdered,
	LuRedo2,
	LuUnderline,
	LuUndo2,
} from "react-icons/lu";
import { useTextEditorStore } from "@/store";
import { Separator } from "../../common/Separator";
import { HeadingLevelButton } from "./HeadingLevelButton";
import { ImageButton } from "./ImageButton";
import { LinkButton } from "./LinkButton";
import { ToolButton } from "./ToolButton";

type Tool =
	| {
			task: string;
			icon: JSX.Element;
			label: string;
	  }
	| {
			separator: true;
	  };

const tools: Tool[] = [
	{
		task: "undo",
		icon: <LuUndo2 />,
		label: "Отменить изменения",
	},
	{
		task: "redo",
		icon: <LuRedo2 />,
		label: "Вернуть изменения",
	},
	{ separator: true },
	{
		task: "bold",
		icon: <LuBold />,
		label: "Жирный",
	},
	{
		task: "italic",
		icon: <LuItalic />,
		label: "Курсив",
	},
	{
		task: "underline",
		icon: <LuUnderline />,
		label: "Подчёркнутый",
	},
	{ separator: true },
	{
		task: "left",
		icon: <LuAlignLeft />,
		label: "Слева",
	},
	{
		task: "center",
		icon: <LuAlignCenter />,
		label: "По центру",
	},
	{
		task: "right",
		icon: <LuAlignRight />,
		label: "Справа",
	},
	{
		task: "justify",
		icon: <LuAlignJustify />,
		label: "По ширине",
	},
	{ separator: true },
	{
		task: "bulletList",
		icon: <LuList />,
		label: "Список",
	},
	{
		task: "orderedList",
		icon: <LuListOrdered />,
		label: "Нумерованный список",
	},
	{ separator: true },
] as const;

type TaskType = Extract<Tool, { task: string }>["task"];

function chainMethods(
	editor: Editor | null,
	command: (chain: ChainedCommands) => ChainedCommands,
) {
	if (!editor) return;

	command(editor.chain().focus()).run();
}

export function Toolbar() {
	const { editor } = useTextEditorStore();

	function handleOnClick(task: TaskType) {
		switch (task) {
			case "undo":
				return chainMethods(editor, (chain) => chain.undo());
			case "redo":
				return chainMethods(editor, (chain) => chain.redo());
			case "bold":
				return chainMethods(editor, (chain) => chain.toggleBold());
			case "italic":
				return chainMethods(editor, (chain) => chain.toggleItalic());
			case "underline":
				return chainMethods(editor, (chain) => chain.toggleUnderline());
			case "orderedList":
				return chainMethods(editor, (chain) =>
					chain.toggleOrderedList(),
				);
			case "bulletList":
				return chainMethods(editor, (chain) =>
					chain.toggleBulletList(),
				);
			case "left":
				return chainMethods(editor, (chain) =>
					chain.setTextAlign("left"),
				);
			case "center":
				return chainMethods(editor, (chain) =>
					chain.setTextAlign("center"),
				);
			case "right":
				return chainMethods(editor, (chain) =>
					chain.setTextAlign("right"),
				);
			case "justify":
				return chainMethods(editor, (chain) =>
					chain.setTextAlign("justify"),
				);
		}
	}

	return (
		<div className="sticky flex items-center gap-x-1 rounded-md rounded-b-none border border-input border-b-1 p-3">
			<HeadingLevelButton />
			{tools.map((tool, index) => {
				if ("separator" in tool) {
					return (
						<Separator
							orientation="vertical"
							className="mx-1 h-10"
							// biome-ignore lint/suspicious/noArrayIndexKey: >
							key={`separator-${index}`}
						/>
					);
				}
				const { task, icon, label } = tool;
				return (
					<ToolButton
						key={task}
						label={label}
						isActive={
							editor?.isActive(task) ||
							editor?.isActive({ textAlign: task })
						}
						onClick={() => handleOnClick(task)}
					>
						{icon}
					</ToolButton>
				);
			})}
			<LinkButton />
			<ImageButton />
		</div>
	);
}
