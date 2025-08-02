import type { Level } from "@tiptap/extension-heading";
import { LuChevronDown } from "react-icons/lu";
import { cn } from "@/shared/utils";
import { useTextEditorStore } from "@/store";
import { Menu } from "../../common/Menu";

export function HeadingLevelButton() {
	const { editor } = useTextEditorStore();

	const headings = [
		{ label: "Параграф", value: 0, fontSize: "text-base" },
		{ label: "Заголовок 1", value: 1, fontSize: "text-4xl" },
		{ label: "Заголовок 2", value: 2, fontSize: "text-2xl" },
		{ label: "Заголовок 3", value: 3, fontSize: "text-xl" },
		{ label: "Заголовок 4", value: 4, fontSize: "text-lg" },
		{ label: "Заголовок 5", value: 5, fontSize: "text-base" },
	];

	function getCurrentHeading() {
		for (let level = 1; level <= 5; level++) {
			if (editor?.isActive("heading", { level })) {
				return `Заголовок ${level}`;
			}
		}

		return "Параграф";
	}

	return (
		<Menu>
			<Menu.Trigger className="flex w-36 cursor-pointer items-center rounded-md border px-2 py-1.5">
				<span className="truncate">{getCurrentHeading()}</span>
				<LuChevronDown className="ml-2 size-4 shrink-0" />
			</Menu.Trigger>
			<Menu.Content showArrow className="flex flex-col gap-y-1 p-1">
				{headings.map(({ label, value, fontSize }) => (
					<Menu.Item
						onAction={() => {
							if (value === 0) {
								editor?.chain().focus().setParagraph().run();
							} else {
								editor
									?.chain()
									.focus()
									.toggleHeading({ level: value as Level })
									.run();
							}
						}}
						key={value}
						style={{ fontSize: fontSize }}
						className={cn(
							"cursor-pointer",
							(value === 0 && !editor?.isActive("heading")) ||
								(editor?.isActive("heading", {
									level: value,
								}) &&
									"bg-secondary"),
						)}
					>
						{label}
					</Menu.Item>
				))}
			</Menu.Content>
		</Menu>
	);
}
