"use client";

import { useRemoveFile } from "@/hooks";
import { cn } from "@/shared/utils";
import { Label } from "../../common/Field";
import { FileInput } from "./FileInput";
import { FileItem } from "./FileItem";
import { useFileUpload } from "./useFile";

interface FileUploadProps {
	isDisabled: boolean;
	onChange: (value: string) => void;
	value: string;

	folder: string;
	contentType?: "image/webp" | "application/pdf";

	label: string;
	errorMessage?: string;
	isPdf?: boolean;
}

export function FileUpload({
	isDisabled,
	onChange,
	value,
	folder,
	contentType,
	label,
	errorMessage,
	isPdf,
}: FileUploadProps) {
	const { isLoadingUpload, handleFileUpload, progress } = useFileUpload({
		onChange,
		folder,
		contentType,
	});
	const { removeFile, isLoadingRemoveFile } = useRemoveFile();

	return (
		<div className="flex flex-col">
			<Label className={cn(errorMessage && "font-medium text-danger")}>
				{label}
			</Label>
			{!value && (
				<FileInput
					isDisabled={isDisabled || isLoadingUpload}
					errorMessage={errorMessage}
					onChange={handleFileUpload}
					isPdf={isPdf}
				/>
			)}
			{value && (
				<FileItem
					progress={progress}
					onRemove={() => {
						removeFile(value);
						onChange("");
					}}
					isDisabled={isDisabled || isLoadingRemoveFile}
					value={value}
				/>
			)}
			{errorMessage && (
				<p className="font-medium text-danger text-xs">
					{errorMessage}
				</p>
			)}
		</div>
	);
}
