"use client";
import { IconGallery } from "@intentui/icons";
import type { DropEvent } from "@react-types/shared";
import type { ChangeEvent, Ref } from "react";
import { isFileDropItem } from "react-aria-components";
import { Description, DropZone, FileTrigger } from "ui";

interface FileDnDProps {
	ref: Ref<HTMLInputElement>;
	onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

export function FileDnD({ ref, onChange }: FileDnDProps) {
	const onDropHandler = async (e: DropEvent) => {
		const item = e.items
			.filter(isFileDropItem)
			.find(
				(item) =>
					item.type === "image/jpeg" ||
					item.type === "image/png" ||
					item.type === "application/pdf",
			);
		if (item) {
			const file = await item.getFile();
			triggerChange(file);
		}
	};

	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	const onSelectHandler = async (e: any) => {
		if (e) {
			const files = Array.from([...e]);
			const file = files[0];
			if (file) {
				triggerChange(file);
			}
		}
	};

	const triggerChange = (file: File) => {
		const event = {
			target: {
				files: [file],
			},
		} as unknown as ChangeEvent<HTMLInputElement>;

		onChange(event);
	};

	return (
		<DropZone
			getDropOperation={(types) =>
				types.has("image/jpeg") ||
				types.has("image/png") ||
				types.has("application/pdf")
					? "copy"
					: "cancel"
			}
			onDrop={onDropHandler}
		>
			<div className="grid space-y-3">
				<div className="mx-auto grid size-12 place-content-center rounded-full border bg-secondary/70 group-data-[drop-target]:border-primary/70 group-data-[drop-target]:bg-primary/20">
					<IconGallery className="size-5" />
				</div>
				<div className="flex justify-center">
					<FileTrigger
						acceptedFileTypes={[
							"image/png",
							"image/jpeg",
							"application/pdf",
						]}
						allowsMultiple={false}
						onSelect={onSelectHandler}
					>
						Загрузите файл
					</FileTrigger>
				</div>
				<Description>
					Или перетащите PNG, JPG, JPEG, WEBP не более 10МБ
				</Description>
			</div>
			<input type="hidden" ref={ref} name="image" onChange={onChange} />
		</DropZone>
	);
}
