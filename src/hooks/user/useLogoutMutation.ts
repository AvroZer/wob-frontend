"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authService } from "@/services";
import { errorCatch } from "@/shared/api";
import { PUBLIC_URL } from "@/shared/config";
import { useAuth } from "../useAuth";

export function useLogoutMutation() {
	const { exit } = useAuth();
	const { push } = useRouter();

	const queryClient = useQueryClient();

	const { mutate: logout, isPending: isLoadingLogout } = useMutation({
		mutationKey: ["logout account"],
		mutationFn: () => authService.logout(),
		onSuccess() {
			exit();
			toast.success("Вы успешно вышли из аккаунта");
			queryClient.removeQueries();
			push(PUBLIC_URL.home());
		},
		onError(error: Error) {
			toast.error("Ошибка", {
				description: errorCatch(error),
			});
		},
	});

	return { logout, isLoadingLogout };
}
