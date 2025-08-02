import { IconPlus, IconX } from "@intentui/icons";
import type { PropsWithChildren } from "react";
import { type TypeModalId, useModalStore } from "@/store";
import { buttonStyles } from "../../common/Button";
import { Modal } from "../../common/Modal";

interface CreateContentModalProps {
	title: string;
	description?: string;
	modalId: TypeModalId;
}

export function CreateContentModal({
	children,
	title,
	description,
	modalId,
}: PropsWithChildren<CreateContentModalProps>) {
	const isOpen = useModalStore((state) => state.isOpen(modalId));
	const open = useModalStore((state) => state.openModal);
	const close = useModalStore((state) => state.closeModal);

	return (
		<Modal
			isOpen={isOpen}
			onOpenChange={(openState) =>
				openState ? open(modalId) : close(modalId)
			}
		>
			<Modal.Trigger
				className={buttonStyles({ intent: "primary" })}
				onPress={() => open(modalId)}
			>
				<IconPlus />
				Создать
			</Modal.Trigger>
			<Modal.Content role="alertdialog" isBlurred size="xl">
				<Modal.Header>
					<Modal.Title className="flex items-center justify-between">
						{title}
						<Modal.Close
							onPress={() => close(modalId)}
							intent="plain"
						>
							<IconX />
						</Modal.Close>
					</Modal.Title>
					{description && (
						<Modal.Description>{description}</Modal.Description>
					)}
				</Modal.Header>
				<Modal.Body className="mb-4">{children}</Modal.Body>
			</Modal.Content>
		</Modal>
	);
}
