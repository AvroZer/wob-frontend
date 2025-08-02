"use client";

import { useState } from "react";
import { LuCheck, LuLink2 } from "react-icons/lu";
import { useTextEditorStore } from "@/store";
import { Button } from "../../common/Button";
import { Input } from "../../common/Field";
import { Menu } from "../../common/Menu";
import { Hint } from "../Hint";

export function LinkButton() {
	const { editor } = useTextEditorStore();
	const [value, setValue] = useState("");

	function onChange(href: string) {
		editor?.chain().focus().extendMarkRange("link").setLink({ href }).run();
		setValue("");
	}

	return (
		<Hint label="Вставить ссылку" placement="top">
			<Menu
				onOpenChange={(open) => {
					if (open) {
						setValue(editor?.getAttributes("link").href || "");
					}
				}}
			>
				<Button size="sq-md" intent="outline">
					<LuLink2 className="size-4" />
				</Button>
				<Menu.Content
					disallowEmptySelection
					showArrow
					className="flex items-center gap-x-2 p-2.5"
				>
					<Menu.Item className="flex items-center gap-x-2 bg-primary/0 p-0 hover:bg-primary/0">
						<Input
							placeholder="https://example.com"
							value={value}
							className="rounded-md border px-2 py-1.5"
							onChange={(e) => setValue(e.target.value)}
							onClick={(e) => e.stopPropagation()}
						/>
						<Button
							size="sq-md"
							onPress={() => onChange(value)}
						>
							<LuCheck />
						</Button>
					</Menu.Item>
				</Menu.Content>
			</Menu>
		</Hint>
	);
}
