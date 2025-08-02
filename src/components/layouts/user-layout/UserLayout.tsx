import type { PropsWithChildren } from "react";

export function UserLayout({ children }: PropsWithChildren<unknown>) {
	return <main className="mt-[130px] flex-1 py-8 px-6">{children}</main>;
}
