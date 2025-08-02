import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useDebounce } from "use-debounce";
import { useGetNewsTable } from "@/hooks/news/useGetNewsTable";
import { formatDate } from "@/shared/utils";
import type { INewsColumn } from "./NewsColumn";

export const useNewsTable = () => {
	const searchParams = useSearchParams();
	const { push } = useRouter();
	const pathname = usePathname();

	const initialPage = parseInt(searchParams.get("page") || "1", 10);
	const initialSearch = searchParams.get("search") || "";

	const [searchTerm, setSearchTerm] = useState<string>(initialSearch);
	const [currentPage, setCurrentPage] = useState<number>(initialPage);

	const [debouncedSearchTerm] = useDebounce(searchTerm, 500);

	const { getNews, isLoadingNews, newsCount, totalPages } = useGetNewsTable({
		limit: 12,
		page: currentPage,
		searchTerm: debouncedSearchTerm,
	});

	const formattedNews = getNews.map((item: INewsColumn) => ({
		id: item.id,
		image: item.image,
		title: item.title,
		createdAt: formatDate(item.createdAt ?? ""),
		isPub: item.isPub,
		slug: item.slug,
		category: item.category,
	}));

	const updateUrlParams = (page: number, search: string) => {
		const params = new URLSearchParams(searchParams.toString());

		if (page > 1) {
			params.set("page", page.toString());
		} else {
			params.delete("page");
		}

		if (search) {
			params.set("search", search);
		} else {
			params.delete("search");
		}

		push(`${pathname}?${params.toString()}`, { scroll: false });
	};

	const handlePageChange = (newPage: number) => {
		setCurrentPage(newPage);
		updateUrlParams(newPage, searchTerm);
	};

	const handleSearch = (searchValue: string) => {
		setSearchTerm(searchValue);
		const resetPage = 1;
		setCurrentPage(resetPage);
		updateUrlParams(resetPage, searchValue);
	};

	return {
		formattedNews,
		isLoadingNews,
		newsCount,
		totalPages,
		currentPage,
		searchTerm,
		handlePageChange,
		handleSearch,
	};
};
