import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import type { Metadata } from "next";
import { GalleryList } from "@/components/features/gallery";
import { galleryService } from "@/services";
import { getQueryClient } from "@/shared/utils";

export const metadata: Metadata = {
	title: "Галерея",
};

export default async function GalleryPage() {
	const queryClient = getQueryClient();

	await queryClient.prefetchQuery({
		queryKey: ["get gallery"],
		queryFn: () => galleryService.getAll(),
	});

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			<GalleryList />
		</HydrationBoundary>
	);
}
