import { useQuery } from "@tanstack/react-query";
import { newsService } from "@/services";

export function useGetNewsById(id: string) {
	const { data: newsById, isLoading: isLoadingNewsById } = useQuery({
		queryKey: ["get news by id"],
		queryFn: () => newsService.getById(id),
	});

	return { newsById, isLoadingNewsById };
}
