"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { TypeNewsSchema } from "@/schemas";
import { newsService } from "@/services";
import { errorCatch } from "@/shared/api";

export function useUpdateNewsMutation() {
	const queryClient = useQueryClient();

	const { mutate: updateNews, isPending: isLoadingUpdateNews } = useMutation({
		mutationKey: ["update news"],
		mutationFn: ({ id, body }: { id: string; body: TypeNewsSchema }) =>
			newsService.update(id, body),
		onSuccess() {
			queryClient.invalidateQueries({
				queryKey: ["get news"],
			});
			toast.success("Новость сохранена");
		},
		onError(error: Error) {
			toast.error("Ошибка", {
				description: errorCatch(error),
			});
		},
	});

	return { updateNews, isLoadingUpdateNews };
}
