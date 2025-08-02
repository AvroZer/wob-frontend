"use client";

import { useState } from "react";
import { LuCheck, LuClipboardPen, LuImagePlus, LuUpload } from "react-icons/lu";
import { useTextEditorStore } from "@/store";
import { Button } from "../../common/Button";
import { Menu } from "../../common/Menu";
import { Modal } from "../../common/Modal";
import { TextField } from "../../common/TextField";
import { Hint } from "../Hint";

export function ImageButton() {
	const { editor } = useTextEditorStore();
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [imageUrl, setImageUrl] = useState("");

	function onChange(src: string) {
		editor?.chain().focus().setImage({ src }).run();
	}

	function onUpload() {
		const input = document.createElement("input");
		input.type = "file";
		input.accept = "image/*";

		input.onchange = (e) => {
			const file = (e.target as HTMLInputElement).files?.[0];
			if (file) {
				const imageUrl = URL.createObjectURL(file);
				onChange(imageUrl);
			}
		};

		input.click();
	}

	function handleImageUrlSubmit() {
		if (imageUrl) {
			onChange(imageUrl);
			setImageUrl("");
			setIsModalOpen(false);
		}
	}

	return (
		<>
			<Hint label="Загрузить изображение" placement="top">
				<Menu>
					<Menu.Trigger className="flex size-9 cursor-pointer items-center justify-center rounded-md border border-input px-2 py-1.5">
						<LuImagePlus className="size-4" />
					</Menu.Trigger>
					<Menu.Content className="p-2">
						<Menu.Item
							className="flex cursor-pointer items-center gap-x-2 p-2"
							onAction={onUpload}
						>
							<LuUpload className="size-4" />
							Загрузить
						</Menu.Item>
						<Menu.Item
							className="flex cursor-pointer items-center gap-x-2 p-2"
							onAction={() => setIsModalOpen(true)}
						>
							<LuClipboardPen className="size-4" />
							Вставить ссылку
						</Menu.Item>
					</Menu.Content>
				</Menu>
			</Hint>
			<Modal isOpen={isModalOpen} onOpenChange={setIsModalOpen}>
				<Modal.Content>
					<Modal.Header>
						<Modal.Title>Вставьте ссылку изображения</Modal.Title>
					</Modal.Header>
					<Modal.Body>
						<div className="mb-10 flex w-full items-center gap-x-2">
							<TextField
								className="w-full"
								placeholder="Вставьте ссылку"
								value={imageUrl}
								onChange={(value) => setImageUrl(value)}
								onKeyDown={(e) => {
									if (e.key === "Enter") {
										handleImageUrlSubmit();
									}
								}}
							/>
							<Button
								size="sq-md"
								onPress={handleImageUrlSubmit}
							>
								<LuCheck />
							</Button>
						</div>
					</Modal.Body>
				</Modal.Content>
			</Modal>
		</>
	);
}
