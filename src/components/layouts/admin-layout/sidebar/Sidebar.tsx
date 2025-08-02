"use client";

import { useSidebar } from "@/hooks";
import { cn } from "@/shared/utils";
import { AdminNav } from "./AdminNav";
import { SidebarHeader } from "./SidebarHeader";

export function Sidebar() {
	const { isCollapsed } = useSidebar();

	return (
		<aside
			className={cn(
				"fixed left-0 z-[49] mt-[75px] flex h-full flex-col border-border border-r transition-all duration-200 ease-in-out",
				isCollapsed ? "w-16" : "w-64",
			)}
		>
			<SidebarHeader />
			<AdminNav />
		</aside>
	);
}
