"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { TypeGallerySchema } from "@/schemas";
import { galleryService } from "@/services";
import { errorCatch } from "@/shared/api";
import { ADMIN_URL } from "@/shared/config";
import { useModalStore } from "@/store";

export function useCreateGalleryMutation() {
	const { closeModal } = useModalStore();
	const queryClient = useQueryClient();
	const { replace } = useRouter();

	const { mutate: createGallery, isPending: isLoadingCreateGallery } =
		useMutation({
			mutationKey: ["create gallery"],
			mutationFn: (body: TypeGallerySchema) =>
				galleryService.create(body),
			onSuccess() {
				queryClient.invalidateQueries({
					queryKey: ["get gallery"],
				});
				replace(ADMIN_URL.gallery());
				closeModal("GALLERY");
				toast.success("Изображение загружен в галерею");
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
			},
		});

	return { createGallery, isLoadingCreateGallery };
}
