import { newsService } from "@/services";
import { useQuery } from "@tanstack/react-query";

export function useGetNewsSimilar(slug: string) {
	const { data: newsSimilar, isLoading: isLoadingNewsSimilar } = useQuery({
		queryKey: ["get similar news"],
		queryFn: () => newsService.getSimilar(slug),
	});

	return { newsSimilar, isLoadingNewsSimilar };
}
