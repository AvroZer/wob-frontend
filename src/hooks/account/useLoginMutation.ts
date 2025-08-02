"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { TypeLoginSchema } from "@/schemas";
import { authService } from "@/services";
import { errorCatch } from "@/shared/api";
import { PUBLIC_URL } from "@/shared/config";
import { useAuth } from "../useAuth";

export function useLoginMutation() {
	const { auth } = useAuth();
	const { replace } = useRouter();

	const { mutate: login, isPending: isLoadingLogin } = useMutation({
		mutationKey: ["login account"],
		mutationFn: (data: TypeLoginSchema) => authService.login(data),
		onSuccess() {
			auth();
			toast.success("Вы успешно вошли в аккаунт");
			replace(PUBLIC_URL.home());
		},
		onError(error: Error) {
			toast.error("Ошибка", {
				description: errorCatch(error),
			});
		},
	});

	return { login, isLoadingLogin };
}
