import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { News } from "@/components/features/news/News";
import { newsService } from "@/services";

type Params = Promise<{ newsSlug: string }>;

async function getNewsBySlug(params: { newsSlug: string }) {
	const { newsSlug } = params;

	try {
		const data = await newsService.getBySlug(newsSlug);

		return data;
	} catch (_error) {
		return notFound();
	}
}

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { newsSlug } = await params;

	const { title, annotation, image } = await getNewsBySlug({ newsSlug });

	return {
		title: title,
		description: annotation,
		openGraph: {
			images: [
				{
					url: image,
					alt: title,
				},
			],
		},
	};
}

export default async function NewsPage({ params }: { params: Params }) {
	const { newsSlug } = await params;

	const news = await getNewsBySlug({ newsSlug });

	return <News news={news} />;
}
