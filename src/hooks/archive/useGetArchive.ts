import { archiveService } from "@/services";
import { useQuery } from "@tanstack/react-query";

export function useGetArchive() {
	const { data: archive, isLoading: isLoadingArchive } = useQuery({
		queryKey: ["get archive"],
		queryFn: () => archiveService.getAll(),
	});

	return { archive, isLoadingArchive };
}
