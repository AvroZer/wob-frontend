"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { booksService } from "@/services";
import { errorCatch } from "@/shared/api";

export function useDeleteBooksMutation() {
	const queryClient = useQueryClient();
	const { back } = useRouter();

	const { mutate: deleteBooks, isPending: isLoadingDeleteBooks } =
		useMutation({
			mutationKey: ["delete books"],
			mutationFn: (id: string) => booksService.delete(id),
			onSuccess() {
				queryClient.invalidateQueries({
					queryKey: ["get books"],
				});
				back();
				toast.success("Книга удалена");
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
			},
		});

	return { deleteBooks, isLoadingDeleteBooks };
}
