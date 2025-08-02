"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { TypeChangePasswordSchema } from "@/schemas";
import { userService } from "@/services/user.service";
import { errorCatch } from "@/shared/api";

export function useChangePasswordMutation() {
	const queryClient = useQueryClient();

	const { mutate: changePassword, isPending: isLoadingChangePassword } =
		useMutation({
			mutationKey: ["change password"],
			mutationFn: (body: TypeChangePasswordSchema) =>
				userService.changePassword(body),
			onSuccess() {
				queryClient.invalidateQueries({
					queryKey: ["get profile"],
				});

				toast.success("Пароль успешно изменён");
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
			},
		});

	return { changePassword, isLoadingChangePassword };
}
