"use client";

import { IconLoader, IconTrash } from "@intentui/icons";
import Image from "next/image";
import { type ChangeEvent, useRef, useState } from "react";
import { toast } from "sonner";
import { Button, FileDnD, Label } from "@/components/ui";
import { useRemoveFile, useUploadFile } from "@/hooks";
import { UploadFileSchema } from "@/schemas";
import { getMediaSource } from "@/shared/utils";

interface FileFormProps {
	folder: string;
	contentType?: "image/webp" | "application/pdf";
	label: string;
	value?: string;
	onChange: (url: string) => void;
	errorMessage: string | undefined;
}

export function FileForm({
	folder,
	contentType = "image/webp",
	label,
	value,
	onChange,
	errorMessage,
}: FileFormProps) {
	const fileInputRef = useRef<HTMLInputElement | null>(null);
	const [image, setImage] = useState<string | undefined>(value);

	const { uploadFile, isLoadingUploadFile } = useUploadFile();
	const { removeFile, isLoadingRemoveFile } = useRemoveFile();

	function handleUpload(event: ChangeEvent<HTMLInputElement>) {
		const file = event.target.files?.[0];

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

		uploadFile(formData, {
			onSuccess: (url: string) => {
				setImage(url);
				onChange(url);
			},
		});
	}

	function handleDelete() {
		if (!image) return;
		removeFile(image, {
			onSuccess: () => {
				setImage(undefined);
				onChange("");
			},
		});
	}

	if (value !== image) {
		setImage(value);
	}

	return (
		<div className="space-y-4 px-4">
			<Label className="font-semibold">{label}</Label>
			{!image ? (
				<div className="flex h-[300px] items-center justify-center rounded-xl">
					{isLoadingUploadFile ? (
						<IconLoader className="size-12 animate-spin text-primary" />
					) : (
						<FileDnD ref={fileInputRef} onChange={handleUpload} />
					)}
				</div>
			) : (
				<div className="relative">
					<div className="relative aspect-square h-[600px] w-full rounded-xl">
						<Image
							src={getMediaSource(image)}
							alt="Файл"
							fill
							draggable={false}
							unoptimized
							className="rounded-xl object-cover"
						/>
						<Button
							onPress={handleDelete}
							isDisabled={isLoadingRemoveFile}
							intent="danger"
							className="absolute top-3 right-3"
						>
							<IconTrash />
						</Button>
					</div>
				</div>
			)}
			{errorMessage && (
				<p className="font-medium text-red-600 text-xs">
					{errorMessage}
				</p>
			)}
		</div>
	);
}
