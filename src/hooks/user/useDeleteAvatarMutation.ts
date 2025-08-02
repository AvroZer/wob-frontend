"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { userService } from "@/services/user.service";
import { errorCatch } from "@/shared/api";

export function useDeleteAvatarMutation() {
	const queryClient = useQueryClient();

	const { mutate: deleteAvatar, isPending: isLoadingDeleteAvatar } =
		useMutation({
			mutationKey: ["delete avatar"],
			mutationFn: () => userService.deleteAvatar(),
			onSuccess() {
				queryClient.invalidateQueries({
					queryKey: ["get profile"],
				});

				toast.success("Вы успешно удалили аватар");
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
			},
		});

	return { deleteAvatar, isLoadingDeleteAvatar };
}
