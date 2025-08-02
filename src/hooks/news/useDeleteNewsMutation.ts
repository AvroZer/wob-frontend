"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { newsService } from "@/services";
import { errorCatch } from "@/shared/api";
import { ADMIN_URL } from "@/shared/config";

export function useDeleteNewsMutation() {
	const queryClient = useQueryClient();
	const { replace } = useRouter();

	const { mutate: deleteNews, isPending: isLoadingDeleteNews } = useMutation({
		mutationKey: ["delete news"],
		mutationFn: (id: string) => newsService.delete(id),
		onSuccess() {
			queryClient.invalidateQueries({
				queryKey: ["get news"],
			});
			replace(ADMIN_URL.news());
			toast.success("Новость удалена");
		},
		onError(error: Error) {
			toast.error("Ошибка", {
				description: errorCatch(error),
			});
		},
	});

	return { deleteNews, isLoadingDeleteNews };
}
