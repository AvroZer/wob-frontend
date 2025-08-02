import type { Metadata } from "next";
import { GalleryEdit } from "@/components/features/admin";
import { NO_INDEX_PAGE } from "@/shared/constants";

export const metadata: Metadata = {
	title: "Редактирование галереи",
	...NO_INDEX_PAGE,
};

export default function AdminGalleryModalPage() {
	return <GalleryEdit />;
}
