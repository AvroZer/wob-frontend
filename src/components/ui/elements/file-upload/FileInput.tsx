import { IconGallery, IconLoader } from "@intentui/icons";
import { type ChangeEvent, useRef } from "react";
import { LuPlus } from "react-icons/lu";
import { cn } from "@/shared/utils";
import { Button } from "../../common/Button";
import { Description } from "../../common/Field";

interface FileInputProps {
	isDisabled: boolean;
	errorMessage?: string;
	onChange: (e: ChangeEvent<HTMLInputElement>) => void;
	isPdf?: boolean;
}

export function FileInput({
	isDisabled,
	errorMessage,
	onChange,
	isPdf,
}: FileInputProps) {
	const fileInputRef = useRef<HTMLInputElement>(null);

	function handleButtonClick() {
		fileInputRef.current?.click();
	}

	if (isDisabled) {
		return (
			<div className="flex h-64 items-center justify-center">
				<IconLoader className="size-12 animate-spin text-primary" />
			</div>
		);
	}

	return (
		<div
			className={cn(
				"rounded-md border border-dashed p-4",
				errorMessage && "border-danger",
			)}
		>
			<div className="grid space-y-3">
				<div
					className={cn(
						"mx-auto grid size-12 place-content-center rounded-full border bg-secondary/30",
						errorMessage && "border-danger",
					)}
				>
					<IconGallery
						className={cn("size-5", errorMessage && "text-danger")}
					/>
				</div>
				<div className="flex justify-center">
					<Button
						intent={errorMessage ? "danger" : "primary"}
						onPress={handleButtonClick}
						isDisabled={isDisabled}
					>
						<LuPlus />
						Выбрать файл
					</Button>
				</div>
				<Description
					className={cn(
						"w-full text-center",
						errorMessage && "text-danger",
					)}
				>
					{isPdf
						? "PDF не более 10МБ"
						: "PNG, JPG, JPEG, WEBP не более 10МБ"}
				</Description>
			</div>
			<input
				type="file"
				ref={fileInputRef}
				onChange={onChange}
				className="hidden"
				disabled={isDisabled}
				accept={isPdf ? ".pdf" : ".webp, .jpg, .png, .jpeg"}
			/>
		</div>
	);
}
