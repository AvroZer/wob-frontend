"use client";

import { IconLoader } from "@intentui/icons";
import type { PropsWithChildren } from "react";
import { cn } from "@/shared/utils";
import { Button, buttonStyles } from "../common/Button";
import { Modal } from "../common/Modal";

interface ConfirmModalProps {
	heading: string;
	message: string;
	onConfirm: () => void;
	isDanger?: boolean;
	isLoading?: boolean;
}

export function ConfirmModal({
	children,
	heading,
	message,
	onConfirm,
	isDanger = true,
	isLoading,
}: PropsWithChildren<ConfirmModalProps>) {
	return (
		<Modal>
			<Modal.Trigger
				className={cn(isDanger && buttonStyles({ intent: "danger" }))}
			>
				{children}
			</Modal.Trigger>
			<Modal.Content role="alertdialog" isBlurred>
				<Modal.Header>
					<Modal.Title>{heading}</Modal.Title>
					<Modal.Description className="text-pretty">
						{message}
					</Modal.Description>
				</Modal.Header>
				<Modal.Footer>
					<Modal.Close>Отменить</Modal.Close>
					<Button
						intent={isDanger ? "danger" : "primary"}
						onPress={onConfirm}
						isPending={isLoading}
					>
						{({ isPending }) => (
							<>
								{isPending && (
									<IconLoader className="animate-spin" />
								)}
								{!isLoading && "Удалить"}
							</>
						)}
					</Button>
				</Modal.Footer>
			</Modal.Content>
		</Modal>
	);
}
