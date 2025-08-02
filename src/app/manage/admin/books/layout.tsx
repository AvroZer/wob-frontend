import type { PropsWithChildren, ReactNode } from "react";

interface BooksLayoutProps {
	modal: ReactNode;
}

export default function BooksLayout({
	children,
	modal,
}: PropsWithChildren<BooksLayoutProps>) {
	return (
		<>
			{children}
			{modal}
		</>
	);
}
