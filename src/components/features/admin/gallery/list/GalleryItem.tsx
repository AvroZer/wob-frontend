import { IconPencilBox } from "@intentui/icons";
import Image from "next/image";
import Link from "next/link";
import { buttonStyles } from "@/components/ui";
import { ADMIN_URL } from "@/shared/config";
import type { IGallery } from "@/shared/types";
import { formatDate, getMediaSource } from "@/shared/utils";

interface GalleryItemProps {
	gallery: IGallery;
}

export function GalleryItem({ gallery }: GalleryItemProps) {
	return (
		<div className="overflow-hidden rounded-lg border shadow-md">
			<div className="relative aspect-square">
				<Image
					src={getMediaSource(gallery.image)}
					alt="Изображение"
					fill
					unoptimized
					draggable={false}
					className="object-cover"
				/>
			</div>
			<div className="flex flex-col space-y-4 p-4">
				<div className="flex items-center justify-between">
					<p className="text-muted-fg text-sm">{gallery.title}</p>
					<p className="text-muted-fg text-sm">
						{formatDate(gallery.createdAt ?? "")}
					</p>
				</div>
				<Link
					className={buttonStyles({ intent: "secondary" })}
					href={ADMIN_URL.galleryEdit(gallery.id)}
				>
					<IconPencilBox />
					Изменить
				</Link>
			</div>
		</div>
	);
}
