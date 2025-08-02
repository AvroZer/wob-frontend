import { useMutation } from "@tanstack/react-query";
import type { Dispatch, SetStateAction } from "react";
import { toast } from "sonner";
import type { FileWithProgress } from "@/components/ui";
import { fileService } from "@/services";
import { errorCatch } from "@/shared/api";

interface UploadArgs {
	formData: FormData;
	setFile: Dispatch<SetStateAction<FileWithProgress | null>>;
};

export function useUploadFile() {
	const { mutateAsync: uploadFile, isPending: isLoadingUploadFile } =
		useMutation({
			mutationKey: ["file upload"],
			mutationFn: async ({ formData, setFile }: UploadArgs) =>
				fileService.upload(formData, setFile),
			onSuccess() {
				toast.success("Файл загружен");
			},
			onError(error: Error) {
				toast.error("Ошибка", {
					description: errorCatch(error),
				});
			},
		});

	return { uploadFile, isLoadingUploadFile };
}

export function useRemoveFile() {
	const { mutate: removeFile, isPending: isLoadingRemoveFile } = useMutation({
		mutationKey: ["file remove"],
		mutationFn: (filePath: string) => fileService.remove(filePath),
		onSuccess() {
			toast.success("Файл удалён");
		},
		onError(error: Error) {
			toast.error("Ошибка", {
				description: errorCatch(error),
			});
		},
	});

	return { removeFile, isLoadingRemoveFile };
}
