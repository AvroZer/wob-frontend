"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { TypeResetPasswordSchema } from "@/schemas";
import { authService } from "@/services";
import { errorCatch } from "@/shared/api";
import { PUBLIC_URL } from "@/shared/config";

export function useResetPasswordMutation(onSuccessCallback?: () => void) {
	const { replace } = useRouter();

	const { mutate: resetPassword, isPending: isLoadingResetPassword } =
		useMutation({
			mutationKey: ["reset password"],
			mutationFn: (body: TypeResetPasswordSchema) =>
				authService.resetPassword(body),
			onSuccess() {
				onSuccessCallback?.();
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
				replace(PUBLIC_URL.login());
			},
		});

	return { resetPassword, isLoadingResetPassword };
}
