"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { galleryService } from "@/services";
import { errorCatch } from "@/shared/api";

export function useDeleteGalleryMutation() {
	const queryClient = useQueryClient();
	const { back } = useRouter();

	const { mutate: deleteGallery, isPending: isLoadingDeleteGallery } =
		useMutation({
			mutationKey: ["delete gallery"],
			mutationFn: (id: string) => galleryService.delete(id),
			onSuccess() {
				queryClient.invalidateQueries({
					queryKey: ["get gallery"],
				});
				back();
				toast.success("Изображение удалено из галереи");
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
			},
		});

	return { deleteGallery, isLoadingDeleteGallery };
}
