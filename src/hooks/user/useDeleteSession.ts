import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { userService } from "@/services";
import { errorCatch } from "@/shared/api";

export function useDeleteSession() {
	const queryClient = useQueryClient();

	const { mutate: deleteSession, isPending: isLoadingDeleteSession } =
		useMutation({
			mutationKey: ["delete session"],
			mutationFn: (id: string) => userService.deleteSession(id),
			onSuccess() {
				queryClient.invalidateQueries({
					queryKey: ["get sessions"],
				});

				toast.success("Сессия успешно удалена");
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
			},
		});

	return { deleteSession, isLoadingDeleteSession };
}
