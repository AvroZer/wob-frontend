"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { TypeCategoriesSchema } from "@/schemas";
import { categoriesService } from "@/services";
import { errorCatch } from "@/shared/api";
import { ADMIN_URL } from "@/shared/config";

export function useCreateCategoriesMutation() {
	const { invalidateQueries } = useQueryClient();
	const { replace } = useRouter();

	const { data: createCategory, isPending: isLoadingCreateCategory } =
		useMutation({
			mutationKey: ["create category"],
			mutationFn: (body: TypeCategoriesSchema) =>
				categoriesService.create(body),
			onSuccess() {
				invalidateQueries({
					queryKey: ["get categories"],
				});
				replace(ADMIN_URL.category());
				toast.success("Категория успешно создана");
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
			},
		});

	return { createCategory, isLoadingCreateCategory };
}
