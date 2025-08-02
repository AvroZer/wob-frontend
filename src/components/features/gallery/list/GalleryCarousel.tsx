"use client";

import Image from "next/image";
import { Modal } from "@/components/ui";
import {
	Carousel,
	CarouselButton,
	CarouselContent,
	CarouselItem,
} from "@/components/ui/common/Carousel";
import type { IGallery } from "@/shared/types";
import { getMediaSource } from "@/shared/utils";
import { ThumbnailList } from "./ThumbnailList";

interface GalleryCarouselProps {
	gallery: IGallery[];
	selectedImageIndex: number | null;
	setSelectedImageIndex: (index: number | null) => void;
}

export function GalleryCarousel({
	gallery,
	selectedImageIndex,
	setSelectedImageIndex,
}: GalleryCarouselProps) {
	const closeModal = () => {
		setSelectedImageIndex(null);
	};

	const handlePrevious = () => {
		if (selectedImageIndex !== null) {
			const newIndex =
				selectedImageIndex === 0
					? gallery.length - 1
					: selectedImageIndex - 1;
			setSelectedImageIndex(newIndex);
		}
	};

	const handleNext = () => {
		if (selectedImageIndex !== null) {
			const newIndex =
				selectedImageIndex === gallery.length - 1
					? 0
					: selectedImageIndex + 1;
			setSelectedImageIndex(newIndex);
		}
	};

	return (
		<Modal isOpen={selectedImageIndex !== null} onOpenChange={closeModal}>
			<Modal.Content size="fullOpacity" isBlurred>
				<Modal.Body>
					<Carousel
						opts={{ loop: true, skipSnaps: true }}
						className="w-full"
						setApi={(api) => {
							if (api && selectedImageIndex !== null) {
								api.scrollTo(selectedImageIndex);
							}
						}}
					>
						<CarouselContent className="relative">
							{gallery.map((item) => (
								<CarouselItem key={item.id}>
									<div className="relative h-[500px] w-full">
										<Image
											src={getMediaSource(item.image)}
											alt={item.title}
											className="object-contain"
											fill
											draggable={false}
										/>
									</div>
								</CarouselItem>
							))}
						</CarouselContent>
						<CarouselButton
							intent="primary"
							segment="previous"
							onPress={handlePrevious}
							className="-translate-y-1/2 absolute top-1/2 left-4"
						/>
						<CarouselButton
							intent="primary"
							segment="next"
							onPress={handleNext}
							className="-translate-y-1/2 absolute top-1/2 right-4"
						/>
					</Carousel>
					<ThumbnailList
						gallery={gallery}
						selectedIndex={selectedImageIndex}
						onSelect={setSelectedImageIndex}
					/>
				</Modal.Body>
			</Modal.Content>
		</Modal>
	);
}
