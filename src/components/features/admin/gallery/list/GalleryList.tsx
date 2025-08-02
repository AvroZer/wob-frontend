"use client";

import {
	CreateContentModal,
	EmptyState,
	HeadingDescription,
	Skeleton,
} from "@/components/ui";
import { useGetGallery } from "@/hooks";
import { GalleryForm } from "../forms/GalleryForm";
import { GalleryItem } from "./GalleryItem";

export function GalleryList() {
	const { gallery, isLoadingGallery } = useGetGallery();

	if (isLoadingGallery) {
		return (
			<div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4">
				{Array.from({ length: 12 }, (_, index) => (
					<div
						// biome-ignore lint/suspicious/noArrayIndexKey: <static>
						key={index}
						className="overflow-hidden rounded-lg border shadow-md"
					>
						<Skeleton className="h-96 w-full bg-primary/10" />
						<div className="p-4">
							<Skeleton className="mb-2 h-6 w-3/4 bg-primary/10" />
							<Skeleton className="h-4 w-1/2 bg-primary/10" />
						</div>
					</div>
				))}
			</div>
		);
	}

	if (!gallery || gallery.length === 0) {
		return (
			<>
				<div className="mb-6 flex items-center justify-between">
					<HeadingDescription
						title="Галерея"
						description="Здесь отображаются все изображения галереи"
						size="lg"
					/>
					<CreateContentModal
						modalId="GALLERY"
						title="Создание изображения для галереи"
					>
						<GalleryForm />
					</CreateContentModal>
				</div>
				<EmptyState />
			</>
		);
	}

	return (
		<>
			<div className="mb-6 flex items-center justify-between">
				<HeadingDescription
					title={`Галерея (${gallery.length || 0})`}
					description="Здесь отображаются все изображения галереи"
					size="lg"
				/>
				<CreateContentModal
					modalId="GALLERY"
					title="Создание изображения для галереи"
				>
					<GalleryForm />
				</CreateContentModal>
			</div>
			<div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4">
				{gallery.length > 0 ? (
					gallery.map((gallery) => (
						<GalleryItem key={gallery.id} gallery={gallery} />
					))
				) : (
					<EmptyState />
				)}
			</div>
		</>
	);
}
