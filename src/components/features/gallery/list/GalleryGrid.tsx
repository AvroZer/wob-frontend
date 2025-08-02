"use client";

import Image from "next/image";
import { useState } from "react";
import type { IGallery } from "@/shared/types";
import { getMediaSource } from "@/shared/utils";
import { GalleryCarousel } from "./GalleryCarousel";

interface GalleryGridProps {
	gallery: IGallery[];
}

export function GalleryGrid({ gallery }: GalleryGridProps) {
	const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(
		null,
	);

	return (
		<>
			<ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
				{gallery.map((item, index) => (
					<li
						key={item.id}
						className="group cursor-pointer overflow-hidden rounded-lg shadow-md transition-shadow duration-300 hover:shadow-lg"
					>
						<div className="relative aspect-[3/2] w-full">
							<Image
								onClick={() => setSelectedImageIndex(index)}
								src={getMediaSource(item.image)}
								alt={item.title}
								fill
								draggable={false}
								className="object-cover"
								sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
							/>
						</div>
					</li>
				))}
			</ul>
			<GalleryCarousel
				gallery={gallery}
				selectedImageIndex={selectedImageIndex}
				setSelectedImageIndex={setSelectedImageIndex}
			/>
		</>
	);
}
