import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { TypeCommentsSchema } from "@/schemas";
import { commentsService } from "@/services";
import { errorCatch } from "@/shared/api";

export function useCreateCommentsMutation(slug: string) {
	const queryClient = useQueryClient();

	const { mutate: createComments, isPending: isLoadingCreateComments } =
		useMutation({
			mutationKey: ["create comments"],
			mutationFn: (body: TypeCommentsSchema) =>
				commentsService.create(slug, body),
			onSuccess() {
				queryClient.invalidateQueries({
					queryKey: ["get comments"],
				});
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
			},
		});

	return { createComments, isLoadingCreateComments };
}
