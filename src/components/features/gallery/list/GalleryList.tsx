"use client";

import { EmptyState } from "@/components/ui";
import { useGetGallery } from "@/hooks";
import { GalleryGrid } from "./GalleryGrid";

export function GalleryList() {
	const { gallery, isLoadingGallery } = useGetGallery();

	if (isLoadingGallery)
		return <div className="py-10 text-center">Загрузка...</div>;

	if (!gallery?.length) return <EmptyState />;

	return <GalleryGrid gallery={gallery} />;
}
