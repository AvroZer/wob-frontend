"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { TypeArchiveSchema } from "@/schemas";
import { archiveService } from "@/services";
import { errorCatch } from "@/shared/api";
import { ADMIN_URL } from "@/shared/config";
import { useModalStore } from "@/store";

export function useCreateArchiveMutation() {
	const { closeModal } = useModalStore();
	const queryClient = useQueryClient();
	const { replace } = useRouter();

	const { mutate: createArchive, isPending: isLoadingCreateArchive } =
		useMutation({
			mutationKey: ["create archive"],
			mutationFn: (body: TypeArchiveSchema) =>
				archiveService.create(body),
			onSuccess() {
				queryClient.invalidateQueries({
					queryKey: ["get archive"],
				});
				replace(ADMIN_URL.archive());
				closeModal("ARCHIVE");
				toast.success("Архив успешно создан");
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
			},
		});

	return { createArchive, isLoadingCreateArchive };
}
