import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import type { TypeCreateAccountSchema } from "@/schemas";
import { authService } from "@/services";
import { errorCatch } from "@/shared/api";

export function useCreateAccountMutation(onSuccessCallback?: () => void) {
	const { mutate: create, isPending: isLoadingCreate } = useMutation({
		mutationKey: ["create account"],
		mutationFn: (data: TypeCreateAccountSchema) => authService.create(data),
		onSuccess() {
			onSuccessCallback?.();
		},
		onError(error: Error) {
			toast.error("Ошибка", {
				description: errorCatch(error),
			});
		},
	});

	return { create, isLoadingCreate };
}
