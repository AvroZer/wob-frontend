import { useInfiniteQuery } from "@tanstack/react-query";
import { newsService } from "@/services";
import type { IQueryParams } from "@/shared/types";

export function useGetNews(params: IQueryParams) {
	const { limit = 12, searchTerm } = params;

	const {
		data: getNews,
		isLoading: isLoadingNews,
		hasNextPage,
		hasPreviousPage,
		isFetchingNextPage,
		fetchNextPage,
	} = useInfiniteQuery({
		queryKey: ["get news", searchTerm],
		queryFn: ({ pageParam }) =>
			newsService.getAll({
				page: pageParam,
				limit: limit,
				searchTerm: searchTerm,
			}),
		initialPageParam: 1,
		getNextPageParam: (data) => {
			return data.pagination.hasMore
				? data.pagination.currentPage + 1
				: undefined;
		},
	});

	const newsCount = getNews?.pages[0].pagination.totalItems;
	const currentPage = getNews?.pages[0].pagination.currentPage;
	const totalPages = getNews?.pages[0].pagination.totalPages;

	return {
		getNews: getNews?.pages.flatMap((page) => page.news),
		isLoadingNews,
		newsCount,
		currentPage,
		totalPages,
		hasNextPage,
		hasPreviousPage,
		isFetchingNextPage,
		fetchNextPage,
	};
}
