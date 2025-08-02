"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { archiveService } from "@/services";
import { errorCatch } from "@/shared/api";

export function useDeleteArchiveMutation() {
	const queryClient = useQueryClient();
	const { back } = useRouter();

	const { mutate: deleteArchive, isPending: isLoadingDeleteArchive } =
		useMutation({
			mutationKey: ["delete archive"],
			mutationFn: (id: string) => archiveService.delete(id),
			onSuccess() {
				queryClient.invalidateQueries({
					queryKey: ["get archive"],
				});
				back();
				toast.success("Архив удалён");
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
			},
		});

	return { deleteArchive, isLoadingDeleteArchive };
}
