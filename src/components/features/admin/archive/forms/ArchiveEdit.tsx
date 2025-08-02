"use client";

import { IconLoader } from "@intentui/icons";
import { EditContentModal } from "@/components/ui";
import { useGetArchiveById } from "@/hooks";
import { ArchiveForm } from "./ArchiveForm";

export function ArchiveEdit() {
	const { getArchiveById, isLoadingArchiveById } = useGetArchiveById();

	if (isLoadingArchiveById) {
		return (
			<EditContentModal
				modalId="ARCHIVE"
				title="Редактирование архива"
				description="Изменить данные об архиве"
			>
				<div className="flex items-center justify-center p-36">
					<IconLoader className="size-6 animate-spin" />
				</div>
			</EditContentModal>
		);
	}

	if (!getArchiveById) {
		return (
			<EditContentModal
				modalId="ARCHIVE"
				title="Редактирование архива"
				description="Изменить данные об архиве"
			>
				<div className="flex items-center justify-center p-36 text-xl">
					Архив не найден
				</div>
			</EditContentModal>
		);
	}

	return (
		<EditContentModal
			modalId="ARCHIVE"
			title="Редактирование архива"
			description="Изменить данные об архиве"
		>
			<ArchiveForm archive={getArchiveById} />
		</EditContentModal>
	);
}
