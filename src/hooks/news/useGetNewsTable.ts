import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { newsService } from "@/services";
import type { INewsResponse, IQueryParams } from "@/shared/types";

export function useGetNewsTable(params: IQueryParams) {
	const { limit = 12, page = 1, searchTerm } = params;

	const {
		data: getNews,
		isLoading: isLoadingNews,
		isFetching,
	} = useQuery<INewsResponse>({
		queryKey: ["get news", page, limit, searchTerm],
		queryFn: () =>
			newsService.getAll({
				page: page,
				limit: limit,
				searchTerm: searchTerm,
			}),
		placeholderData: keepPreviousData,
	});

	const newsCount = getNews?.pagination?.totalItems || 0;
	const currentPage = getNews?.pagination?.currentPage || 1;
	const totalPages = getNews?.pagination?.totalPages || 1;

	return {
		getNews: getNews?.news || [],
		isLoadingNews,
		isFetching,
		newsCount,
		currentPage,
		totalPages,
	};
}
