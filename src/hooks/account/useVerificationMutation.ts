"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authService } from "@/services";
import { errorCatch } from "@/shared/api";
import { PUBLIC_URL } from "@/shared/config";
import { useAuth } from "../useAuth";

export function useVerificationMutation() {
	const { auth } = useAuth();
	const { replace } = useRouter();

	const { mutate: verification, isPending: isLoadingVerification } =
		useMutation({
			mutationKey: ["verification account"],
			mutationFn: (token: string) => authService.verify(token),
			onSuccess() {
				auth();
				toast.success("Ваш аккаунт подтверждён");
				replace(PUBLIC_URL.home());
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
				replace(PUBLIC_URL.login());
			},
		});

	return { verification, isLoadingVerification };
}
