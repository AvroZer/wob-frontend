"use client";

import { IconX } from "@intentui/icons";
import { useParams, useRouter } from "next/navigation";
import type { PropsWithChildren } from "react";
import { type TypeModalId, useModalStore } from "@/store";
import { Modal } from "../../common/Modal";

interface EditContentModalProps {
	title: string;
	description: string;
	modalId: TypeModalId;
}

export function EditContentModal({
	children,
	title,
	description,
	modalId,
}: PropsWithChildren<EditContentModalProps>) {
	const params = useParams();
	const open = useModalStore((state) => state.openModal);
	const close = useModalStore((state) => state.closeModal);

	const { back } = useRouter();

	return (
		<Modal
			isOpen={!!params}
			onOpenChange={(openState) =>
				openState ? open(modalId) : close(modalId)
			}
		>
			<Modal.Content role="alertdialog" isBlurred size="xl">
				<Modal.Header>
					<Modal.Title className="flex items-center justify-between">
						{title}
						<Modal.Close
							onPress={() => {
								close(modalId);
								back();
							}}
							intent="plain"
						>
							<IconX />
						</Modal.Close>
					</Modal.Title>
					<Modal.Description>{description}</Modal.Description>
				</Modal.Header>
				<Modal.Body className="mb-4">{children}</Modal.Body>
			</Modal.Content>
		</Modal>
	);
}
