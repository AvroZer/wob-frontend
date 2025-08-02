"use client";

import NextTopLoader from "nextjs-toploader";
import type { PropsWithChildren } from "react";
import { Toast } from "@/components/ui";
import { TanstackQueryProvider } from "./TanstackQueryProvider";
import { ThemeProvider } from "./ThemeProvider";

export function MainProvider({ children }: PropsWithChildren<unknown>) {
	return (
		<TanstackQueryProvider>
			<NextTopLoader color="#1352a4" showSpinner={false} />
			<Toast />
			<ThemeProvider attribute="class">{children}</ThemeProvider>
		</TanstackQueryProvider>
	);
}
