"use client";

import { IconLoader } from "@intentui/icons";
import { EditContentModal } from "@/components/ui";
import { useGetGalleryById } from "@/hooks";
import { GalleryForm } from "./GalleryForm";

export function GalleryEdit() {
	const { getGalleryById, isLoadingGalleryById } = useGetGalleryById();

	if (isLoadingGalleryById) {
		return (
			<EditContentModal
				modalId="GALLERY"
				title="Изменить данные"
				description="Изменить данные об изображении галереи"
			>
				<div className="flex items-center justify-center p-36">
					<IconLoader className="size-6 animate-spin" />
				</div>
			</EditContentModal>
		);
	}

	if (!getGalleryById) {
		return (
			<EditContentModal
				modalId="GALLERY"
				title="Изменить данные"
				description="Изменить данные об изображении галереи"
			>
				<div className="flex items-center justify-center p-36 text-xl">
					Контент галереи не найден
				</div>
			</EditContentModal>
		);
	}

	return (
		<EditContentModal
			modalId="GALLERY"
			title="Изменить данные"
			description="Изменить данные об изображении галереи"
		>
			<GalleryForm gallery={getGalleryById} />
		</EditContentModal>
	);
}
