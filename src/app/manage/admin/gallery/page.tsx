import type { Metadata } from "next";

import { GalleryList } from "@/components/features/admin";
import { NO_INDEX_PAGE } from "@/shared/constants";

export const metadata: Metadata = {
	title: "Галерея",
	...NO_INDEX_PAGE,
};

export default function AdminGalleryPage() {
	return <GalleryList />;
}
