import type { PropsWithChildren } from "react";
import { Header, UserLayout, UserNav } from "@/components/layouts";

export default function MainLayout({ children }: PropsWithChildren<unknown>) {
	return (
		<div className="flex h-svh flex-col">
			<div className="flex-1">
				<div className="fixed inset-y-0 z-50 h-[75px] w-full">
					<Header />
					<UserNav />
				</div>
				<UserLayout>{children}</UserLayout>
			</div>
		</div>
	);
}
