"use client";

import { useMutation } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import type { TypeNewPasswordSchema } from "@/schemas";
import { authService } from "@/services";
import { errorCatch } from "@/shared/api";
import { PUBLIC_URL } from "@/shared/config";

export function useNewPasswordMutation() {
	const { replace } = useRouter();
	const { token } = useParams<{ token: string }>();

	const { mutate: newPassword, isPending: isLoadingNewPassword } =
		useMutation({
			mutationKey: ["new password"],
			mutationFn: (body: TypeNewPasswordSchema) =>
				authService.newPassword(body, token),
			onSuccess() {
				toast.success("Вы успешно изменили пароль");
				replace(PUBLIC_URL.login());
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
				replace(PUBLIC_URL.login());
			},
		});

	return { newPassword, isLoadingNewPassword };
}
