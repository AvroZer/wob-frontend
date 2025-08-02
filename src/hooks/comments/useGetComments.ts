import { commentsService } from "@/services";
import { useQuery } from "@tanstack/react-query";

export function useGetComments(slug: string) {
	const { data: comments, isLoading: isLoadingComments } = useQuery({
		queryKey: ["get comments"],
		queryFn: () => commentsService.getAll(slug),
	});

	return { comments, isLoadingComments };
}
