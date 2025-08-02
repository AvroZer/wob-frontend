import { useMutation } from "@tanstack/react-query";
import type { AxiosProgressEvent } from "axios";
import { type ChangeEvent, useState } from "react";
import { toast } from "sonner";
import { UploadFileSchema } from "@/schemas";
import { fileService } from "@/services";
import { errorCatch } from "@/shared/api";

interface useFileUploadProps {
	onChange: (value: string) => void;
	folder: string;
	contentType?: "image/webp" | "application/pdf";
}

export function useFileUpload({
	onChange,
	folder,
	contentType = "image/webp",
}: useFileUploadProps) {
	const [progress, setProgress] = useState(0);

	const { mutate: upload, isPending: isLoadingUpload } = useMutation({
		mutationKey: ["file upload test"],
		mutationFn: async (data: {
			formData: FormData;
			onUploadProgress?: (progressEvent: AxiosProgressEvent) => void;
		}) => {
			const { formData, onUploadProgress } = data;
			return fileService.upload(formData, { onUploadProgress });
		},
		onSuccess(data) {
			toast.success("Файл загружен");
			onChange(data);
		},
		onError(error: Error) {
			toast.error("Ошибка", {
				description: errorCatch(error),
			});
		},
	});

	function handleFileUpload(e: ChangeEvent<HTMLInputElement>) {
		const file = e.target.files?.[0];

		if (!file) return;

		const validationResult = UploadFileSchema.safeParse({ file });

		if (!validationResult.success) {
			toast.error("Ошибка валидации файла");
			return;
		}

		const formData = new FormData();
		formData.append("file", file);
		formData.append("folder", folder);
		formData.append("contentType", contentType);

		upload({
			formData,
			onUploadProgress: (progressEvent) => {
				const percent = Math.round(
					(progressEvent.loaded * 100) / (progressEvent.total || 1),
				);
				setProgress(percent);
			},
		});
	}

	return { isLoadingUpload, handleFileUpload, progress };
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
