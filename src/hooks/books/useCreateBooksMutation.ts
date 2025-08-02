"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { TypeBooksSchema } from "@/schemas";
import { booksService } from "@/services";
import { errorCatch } from "@/shared/api";
import { ADMIN_URL } from "@/shared/config";
import { useModalStore } from "@/store";

export function useCreateBooksMutation() {
	const { closeModal } = useModalStore();
	const queryClient = useQueryClient();
	const { replace } = useRouter();

	const { mutate: createBooks, isPending: isLoadingCreateBooks } =
		useMutation({
			mutationKey: ["create books"],
			mutationFn: (body: TypeBooksSchema) => booksService.create(body),
			onSuccess() {
				queryClient.invalidateQueries({
					queryKey: ["get books"],
				});
				replace(ADMIN_URL.books());
				closeModal("BOOK");
				toast.success("Книга успешно создана");
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
			},
		});

	return { createBooks, isLoadingCreateBooks };
}
