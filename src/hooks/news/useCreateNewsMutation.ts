"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { TypeNewsSchema } from "@/schemas";
import { newsService } from "@/services";
import { errorCatch } from "@/shared/api";
import { ADMIN_URL } from "@/shared/config";

export function useCreateNewsMutation() {
	const queryClient = useQueryClient();
	const { replace } = useRouter();

	const { mutate: createNews, isPending: isLoadingCreateNews } = useMutation({
		mutationKey: ["create news"],
		mutationFn: (body: TypeNewsSchema) => newsService.create(body),
		onSuccess() {
			queryClient.invalidateQueries({
				queryKey: ["get news"],
			});
			replace(ADMIN_URL.news());
			toast.success("Новость успешно создана");
		},
		onError(error: Error) {
			toast.error("Ошибка", {
				description: errorCatch(error),
			});
		},
	});

	return { createNews, isLoadingCreateNews };
}
