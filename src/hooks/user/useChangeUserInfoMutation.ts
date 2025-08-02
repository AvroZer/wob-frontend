"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { TypeChangeUserInfoSchema } from "@/schemas";
import { userService } from "@/services/user.service";
import { errorCatch } from "@/shared/api";

export function useChangeUserInfoMutation() {
	const queryClient = useQueryClient();

	const { mutate: changeUserInfo, isPending: isLoadingChangeUserInfo } =
		useMutation({
			mutationKey: ["change user info"],
			mutationFn: (body: TypeChangeUserInfoSchema) =>
				userService.changeUserInfo(body),
			onSuccess() {
				queryClient.invalidateQueries({
					queryKey: ["get profile"],
				});

				toast.success("Информация успешно изменена");
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
			},
		});

	return { changeUserInfo, isLoadingChangeUserInfo };
}
