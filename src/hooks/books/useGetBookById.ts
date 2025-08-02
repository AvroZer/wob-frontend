import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { booksService } from "@/services";

export function useGetBookById() {
	const { booksId } = useParams<{ booksId: string }>();

	const { data: getBookById, isLoading: isLoadingBooksById } = useQuery({
		queryKey: ["get books by id", booksId],
		queryFn: () => booksService.getById(booksId),
	});

	return { getBookById, isLoadingBooksById };
}
