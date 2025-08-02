"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { newsService } from "@/services";
import { errorCatch } from "@/shared/api";

export function usePublishNewsMutation() {
	const queryClient = useQueryClient();

	const { mutate: publishNews, isPending: isLoadingPublishNews } =
		useMutation({
			mutationKey: ["publish news"],
			mutationFn: (id: string) => newsService.publish(id),
			onSuccess() {
				queryClient.invalidateQueries({
					queryKey: ["get news"],
				});
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
			},
		});

	return { publishNews, isLoadingPublishNews };
}
