"use client";

import type { PropsWithChildren } from "react";
import { useSidebar } from "@/hooks";
import { cn } from "@/shared/utils";

export function AdminLayout({ children }: PropsWithChildren<unknown>) {
	const { isCollapsed } = useSidebar();

	return (
		<main
			className={cn(
				"mt-[75px] flex-1 px-6 py-8",
				isCollapsed ? "ml-16" : "ml-16 lg:ml-64",
			)}
		>
			{children}
		</main>
	);
}
