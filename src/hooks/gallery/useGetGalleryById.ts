import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { galleryService } from "@/services";

export function useGetGalleryById() {
	const { galleryId } = useParams<{ galleryId: string }>();
	
	const { data: getGalleryById, isLoading: isLoadingGalleryById } = useQuery({
		queryKey: ["get gallery by id", galleryId],
		queryFn: () => galleryService.getById(galleryId),
	});

	return { getGalleryById, isLoadingGalleryById };
}
