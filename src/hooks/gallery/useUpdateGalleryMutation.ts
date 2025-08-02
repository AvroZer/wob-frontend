"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { TypeGallerySchema } from "@/schemas";
import { galleryService } from "@/services";
import { errorCatch } from "@/shared/api";
import { useModalStore } from "@/store";

export function useUpdateGalleryMutation() {
	const queryClient = useQueryClient();
	const { closeModal } = useModalStore();
	const { back } = useRouter();

	const { mutate: updateGallery, isPending: isLoadingUpdateGallery } =
		useMutation({
			mutationKey: ["update gallery"],
			mutationFn: ({
				id,
				body,
			}: {
				id: string;
				body: TypeGallerySchema;
			}) => galleryService.update(id, body),
			onSuccess() {
				queryClient.invalidateQueries({
					queryKey: ["get gallery"],
				});
				back();
				closeModal("BOOK");
				toast.success("Изображение галереи сохранено");
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
			},
		});

	return { updateGallery, isLoadingUpdateGallery };
}
