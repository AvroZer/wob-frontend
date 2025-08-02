"use client";

import { IconArrowWallLeft, IconArrowWallRight } from "@intentui/icons";
import { Hint } from "@/components/ui";
import { useSidebar } from "@/hooks";

export function SidebarHeader() {
	const { isCollapsed, open, close } = useSidebar();

	const label = isCollapsed ? "Расширить" : "Свернуть";

	return isCollapsed ? (
		<div className="mb-4 hidden w-full items-center justify-center pt-4 lg:flex">
			<Hint label={label} placement="right" onPress={open}>
				<IconArrowWallRight className="size-6" />
			</Hint>
		</div>
	) : (
		<div className="mb-2 flex w-full items-center justify-between p-3 pl-4">
			<h2 className="font-semibold text-fg text-lg">Навигация</h2>
			<Hint label={label} placement="right" onPress={close}>
				<IconArrowWallLeft className="size-6" />
			</Hint>
		</div>
	);
}
