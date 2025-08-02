"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { TypeUploadFileSchema } from "@/schemas";
import { userService } from "@/services/user.service";
import { errorCatch } from "@/shared/api";

export function useChangeAvatarMutation() {
	const queryClient = useQueryClient();

	const { mutate: changeAvatar, isPending: isLoadingChangeAvatar } =
		useMutation({
			mutationKey: ["change avatar"],
			mutationFn: (body: TypeUploadFileSchema) =>
				userService.changeAvatar(body),
			onSuccess() {
				queryClient.invalidateQueries({
					queryKey: ["get profile"],
				});

				toast.success("Вы успешно обновили аватар");
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
			},
		});

	return { changeAvatar, isLoadingChangeAvatar };
}
