import { NewsContent } from "@/components/features/admin";
import { newsService } from "@/services";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const revalidate = 30;

async function getAllNews() {
	try {
		const data = await newsService.getAll();

		return data;
	} catch (error) {
		return notFound();
	}
}

type Params = Promise<{ searchTerm: string }>;

export async function generateMetadata(props: {
	searchParams: Promise<{ searchTerm: string }>;
}): Promise<Metadata> {
	const searchParams = await props.searchParams;

	return {
		title: searchParams.searchTerm
			? `${"Поиск по запросу"} "${searchParams.searchTerm}"`
			: "zxc",
	};
}

export default async function ResultsPage() {
	const data = await getAllNews();

	return <NewsContent news={data} />
}
