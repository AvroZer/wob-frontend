import type { PropsWithChildren, ReactNode } from "react";

interface ArchivesLayoutProps {
	modal: ReactNode;
}

export default function ArchivesLayout({
	children,
	modal,
}: PropsWithChildren<ArchivesLayoutProps>) {
	return (
		<>
			{children}
			{modal}
		</>
	);
}
