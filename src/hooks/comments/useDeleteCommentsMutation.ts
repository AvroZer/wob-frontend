import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { commentsService } from "@/services";
import { errorCatch } from "@/shared/api";

export function useDeleteCommentsMutation() {
	const queryClient = useQueryClient();

	const { mutate: deleteComments, isPending: isLoadingDeleteComments } =
		useMutation({
			mutationKey: ["delete comments"],
			mutationFn: (id: string) => commentsService.delete(id),
			onSuccess() {
				queryClient.invalidateQueries({
					queryKey: ["get comments"],
				});
				toast.success("Комментарий удалён");
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
			},
		});

	return { deleteComments, isLoadingDeleteComments };
}
