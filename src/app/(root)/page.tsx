import type { Metadata } from "next";
import { NewsList } from "@/components/features/admin";
import { newsService } from "@/services";

export const revalidate = 30;

export const metadata: Metadata = {
	title: "Главная",
	description: "",
};

interface HomeProps {
	searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

async function getNews(page: number) {
	const data = await newsService.getAll({
		limit: 16,
		page,
	});

	return data;
}

export default async function Home({ searchParams }: HomeProps) {
	const { page } = await searchParams;

	const currentPage = parseInt(page as string) || 1;

	const { news, pagination } = await getNews(currentPage);

	return <NewsList heading="Новости" news={news} pagination={pagination} />;
}
