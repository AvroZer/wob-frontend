"use client";

import Image from "next/image";
import type { IGallery } from "@/shared/types";
import { cn, getMediaSource } from "@/shared/utils";

interface ThumbnailListProps {
	gallery: IGallery[];
	selectedIndex: number | null;
	onSelect: (index: number) => void;
}

export function ThumbnailList({
	gallery,
	selectedIndex,
	onSelect,
}: ThumbnailListProps) {
	if (selectedIndex === null) return null;

	const getThumbnails = () => {
		const thumbnails = [];
		const total = gallery.length;
		const prevIndex = selectedIndex === 0 ? total - 1 : selectedIndex - 1;
		const nextIndex = selectedIndex === total - 1 ? 0 : selectedIndex + 1;

		thumbnails.push(gallery[prevIndex]);
		thumbnails.push(gallery[selectedIndex]);
		thumbnails.push(gallery[nextIndex]);

		return { thumbnails, prevIndex, nextIndex };
	};

	const handleInteraction =
		(index: number) => (event: React.MouseEvent | React.KeyboardEvent) => {
			if (
				event.type === "click" ||
				(event.type === "keydown" &&
					(event as React.KeyboardEvent).key === "Enter")
			) {
				onSelect(index);
			}
		};

	return (
		<div className="mt-4 flex justify-center gap-4">
			{getThumbnails().thumbnails.map((item, index) => {
				const targetIndex =
					index === 0
						? getThumbnails().prevIndex
						: index === 1
							? selectedIndex
							: getThumbnails().nextIndex;
				return (
					<button
						key={item.id}
						type="button"
						className={cn(
							"relative h-20 w-20 cursor-pointer overflow-hidden rounded-md",
							selectedIndex === targetIndex
								? "ring-2 ring-blue-500"
								: "opacity-70",
						)}
						onClick={handleInteraction(targetIndex)}
						onKeyDown={handleInteraction(targetIndex)}
					>
						<Image
							src={getMediaSource(item.image)}
							alt={item.title}
							className="object-cover"
							fill
							draggable={false}
						/>
					</button>
				);
			})}
		</div>
	);
}
