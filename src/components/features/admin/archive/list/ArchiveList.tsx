"use client";

import {
	CreateContentModal,
	EmptyState,
	HeadingDescription,
	Skeleton,
} from "@/components/ui";
import { useGetArchive } from "@/hooks";
import { ArchiveForm } from "../forms/ArchiveForm";
import { ArchiveItem } from "./ArchiveItem";

export function ArchiveList() {
	const { archive, isLoadingArchive } = useGetArchive();

	if (isLoadingArchive) {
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

	if (!archive || archive.length === 0) {
		return (
			<>
				<div className="mb-6 flex items-center justify-between">
					<HeadingDescription
						title="Архивы"
						description="Здесь отображаются все архивы"
						size="lg"
					/>
					<CreateContentModal
						modalId="ARCHIVE"
						title="Создание архива"
					>
						<ArchiveForm />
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
					title={`Архивы (${archive.length || 0})`}
					description="Здесь отображаются все архивы"
					size="lg"
				/>
				<CreateContentModal modalId="ARCHIVE" title="Создание архива">
					<ArchiveForm />
				</CreateContentModal>
			</div>
			<div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4">
				{archive.length > 0 ? (
					archive.map((archive) => (
						<ArchiveItem key={archive.id} archive={archive} />
					))
				) : (
					<EmptyState />
				)}
			</div>
		</>
	);
}
