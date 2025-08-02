import type { Metadata } from "next";
import { ArchiveList } from "@/components/features/admin";
import { archiveService } from "@/services";

export const metadata: Metadata = {
	title: "Архив",
};

async function getArchive() {
	const data = await archiveService.getAll();

	return data;
}

export default async function ArchivePage() {
	const data = await getArchive();

	return <ArchiveList images={data} />;
}
