import { commentsService } from "@/services";
import { useQuery } from "@tanstack/react-query";

export function useGetCommentsById(id: string) {
	const { data: commentsById, isLoading: isLoadingCommentsById } = useQuery({
		queryKey: ["get comments by id"],
		queryFn: () => commentsService.getById(id),
	});

	return { commentsById, isLoadingCommentsById };
}
