import {
	APP_URL,
	SITE_DESCRIPTION,
	SITE_KEYWORDS,
	SITE_NAME,
} from "@/shared/constants";
import { MainProvider } from "@/shared/providers";
import "@/shared/styles/globals.css";
import "@/shared/styles/themes.css";
import { GeistSans } from "geist/font/sans";
import type { Metadata } from "next";
import Head from "next/head";
import type { ReactNode } from "react";

export const metadata: Metadata = {
	title: {
		absolute: SITE_NAME,
		template: `${SITE_NAME} | %s`,
	},
	description: SITE_DESCRIPTION,
	metadataBase: new URL(APP_URL),
	applicationName: SITE_NAME,
	keywords: SITE_KEYWORDS,
	generator: "Next JS",
	creator: "AvroZer",
	publisher: "ООО «Издательский Дом «ЭКОС»",
	icons: {
		icon: "/images/favicon.svg",
		shortcut: "/images/favicon.svg",
	},
	openGraph: {
		title: SITE_NAME,
		description: SITE_DESCRIPTION,
		type: "article",
		emails: ["ludvikom@yandex.ru"],
		locale: "ru_RU",
		url: new URL(APP_URL),
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: ReactNode;
}>) {
	return (
		<html lang="ru" suppressHydrationWarning>
			<Head>
				<link
					rel="shortcut icon"
					href="/images/favicon.svg"
					type="image/svg+xml"
				/>
			</Head>
			<body className={GeistSans.variable}>
				<MainProvider>{children}</MainProvider>
			</body>
		</html>
	);
}
