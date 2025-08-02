"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { RouteItem } from "@/shared/types";
import { cn } from "@/shared/utils";

interface NavigationProps {
	route: RouteItem;
};

export function NavigationItem({ route }: NavigationProps) {
	const pathname = usePathname();
	const isActive = pathname === route.href || pathname.startsWith(route.href);

	return (
		<li className="flex-grow">
			<Link
				href={route.href}
				className={cn(
					"flex h-full w-full items-center justify-center gap-x-4 border-t-0 border-r-1 border-b-1 px-2 py-4 transition-colors duration-200 hover:bg-primary/90 hover:text-white",
					isActive && "bg-primary text-white",
				)}
			>
				{route.label}
			</Link>
		</li>
	);
}
