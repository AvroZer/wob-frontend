import { useQuery } from "@tanstack/react-query";
import { booksService } from "@/services";

export function useGetBooks() {
	const { data: books, isLoading: isLoadingBooks } = useQuery({
		queryKey: ["get books"],
		queryFn: () => booksService.getAll(),
	});

	return { books, isLoadingBooks };
}
