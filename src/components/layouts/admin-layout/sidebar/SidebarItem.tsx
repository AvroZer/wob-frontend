"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonStyles, Hint } from "@/components/ui";
import { useSidebar } from "@/hooks";
import type { RouteItem } from "@/shared/types";

type SidebarItemProps = {
	route: RouteItem;
};

export function SidebarItem({ route }: SidebarItemProps) {
	const pathname = usePathname();

	const { isCollapsed } = useSidebar();

	const isActive = pathname === route.href || pathname.startsWith(route.href);

	return isCollapsed ? (
		<li className="w-full">
			<Hint label={route.label} placement="right">
				<Link
					className={buttonStyles({
						intent: isActive ? "primary" : "outline",
						className:
							"flex w-full items-center justify-start gap-x-4",
					})}
					href={route.href}
				>
					<route.icons
						style={{
							width: "1.5rem",
							height: "1.5rem",
							opacity: "100%",
						}}
					/>
				</Link>
			</Hint>
		</li>
	) : (
		<li className="w-full">
			<Link
				href={route.href}
				className={buttonStyles({
					intent: isActive ? "primary" : "outline",
					className: "flex w-full items-center justify-start gap-x-4",
				})}
			>
				<route.icons
					style={{
						width: "1.5rem",
						height: "1.5rem",
						opacity: "100%",
					}}
				/>
				{route.label}
			</Link>
		</li>
	);
}
