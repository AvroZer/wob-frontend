"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { TypeBooksSchema } from "@/schemas";
import { booksService } from "@/services";
import { errorCatch } from "@/shared/api";
import { useModalStore } from "@/store";

export function useUpdateBooksMutation() {
	const queryClient = useQueryClient();
	const { closeModal } = useModalStore();
	const { back } = useRouter();

	const { mutate: updateBooks, isPending: isLoadingUpdateBooks } =
		useMutation({
			mutationKey: ["update books"],
			mutationFn: ({ id, body }: { id: string; body: TypeBooksSchema }) =>
				booksService.update(id, body),
			onSuccess() {
				queryClient.invalidateQueries({
					queryKey: ["get books"],
				});
				back();
				closeModal("BOOK");
				toast.success("Книга сохранена");
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
			},
		});

	return { updateBooks, isLoadingUpdateBooks };
}
