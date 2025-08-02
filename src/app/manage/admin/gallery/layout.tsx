import type { PropsWithChildren, ReactNode } from "react";

interface GalleryLayoutProps {
	modal: ReactNode;
}

export default function GalleryLayout({
	children,
	modal,
}: PropsWithChildren<GalleryLayoutProps>) {
	return (
		<>
			{children}
			{modal}
		</>
	);
}
