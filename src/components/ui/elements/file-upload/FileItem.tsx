import Image from "next/image";
import { LuTrash2 } from "react-icons/lu";
import { getMediaSource } from "@/shared/utils";
import { Button } from "../../common/Button";
import { ProgressBar } from "../../common/ProgressBar";
import { getFileIcon } from "../file-upload/file-upload.helper";

interface FileItemProps {
	progress: number;
	onRemove: () => void;
	isDisabled: boolean;
	value: string;
}

export function FileItem({
	progress,
	onRemove,
	isDisabled,
	value,
}: FileItemProps) {
	const Icon = getFileIcon("application/pdf");
	const isPdf = value.endsWith(".pdf");

	return (
		<>
			<div className="relative w-full">
				{!isPdf ? (
					<div className="relative h-64 ">
						<Image
							src={getMediaSource(value)}
							alt={value || "Файл"}
							fill
							className="rounded-t-xl object-cover"
						/>
					</div>
				) : (
					<div className="flex items-center justify-center bg-secondary/10">
						<Icon size={80} className="text-primary" />
					</div>
				)}
				{value && (
					<Button
						isDisabled={isDisabled}
						onPress={onRemove}
						intent="danger"
						size="sq-lg"
						className="absolute top-3 right-3 p-0"
					>
						<LuTrash2 className="size-5" />
					</Button>
				)}
			</div>
			<ProgressBar className="mt-2" value={progress || 100} />
		</>
	);
}
