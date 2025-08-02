"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { TypeArchiveSchema } from "@/schemas";
import { archiveService } from "@/services";
import { errorCatch } from "@/shared/api";
import { useModalStore } from "@/store";

export function useUpdateArchiveMutation() {
	const queryClient = useQueryClient();
	const { closeModal } = useModalStore();
	const { back } = useRouter();

	const { mutate: updateArchive, isPending: isLoadingUpdateArchive } =
		useMutation({
			mutationKey: ["update archive"],
			mutationFn: ({
				id,
				body,
			}: {
				id: string;
				body: TypeArchiveSchema;
			}) => archiveService.update(id, body),
			onSuccess() {
				queryClient.invalidateQueries({
					queryKey: ["get archive"],
				});
				back();
				closeModal("ARCHIVE");
				toast.success("Архив сохранён");
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
			},
		});

	return { updateArchive, isLoadingUpdateArchive };
}
