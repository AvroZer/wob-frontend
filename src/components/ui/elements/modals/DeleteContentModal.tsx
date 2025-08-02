"use client";

import { IconTrash } from "@intentui/icons";
import { ConfirmModal } from "../ConfirmModal";

interface DeleteContentModalProps {
	onConfirm: () => void;
	isLoading: boolean;
	heading: string;
	message: string;
}

export function DeleteContentModal({
	onConfirm,
	isLoading,
	heading,
	message,
}: DeleteContentModalProps) {
	return (
		<ConfirmModal
			heading={heading}
			message={message}
			onConfirm={onConfirm}
			isLoading={isLoading}
		>
			<IconTrash className="opacity-100" />
			Удалить
		</ConfirmModal>
	);
}
