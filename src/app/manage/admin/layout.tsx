import type { PropsWithChildren } from "react";
import { AdminLayout, Header, Sidebar } from "@/components/layouts";

export default function Layout({ children }: PropsWithChildren<unknown>) {
	return (
		<div className="flex h-svh flex-col">
			<div className="flex-1">
				<div className="fixed inset-y-0 z-50 h-[75px] w-full">
					<Header />
				</div>
				<Sidebar />
				<AdminLayout>{children}</AdminLayout>
			</div>
		</div>
	);
}
