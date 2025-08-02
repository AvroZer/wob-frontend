import { useQuery } from "@tanstack/react-query";
import { galleryService } from "@/services";

export function useGetGallery() {
	const { data: gallery, isLoading: isLoadingGallery } = useQuery({
		queryKey: ["get gallery"],
		queryFn: () => galleryService.getAll(),
	});

	return { gallery, isLoadingGallery };
}
