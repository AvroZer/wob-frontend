import { EmptyState, HeadingDescription } from "@/components/ui";
import type { INews, IPagination } from "@/shared/types";
import { NewsCard } from "./NewsCard";
import { PaginationWithLinks } from "./PaginationWithLinks";

interface NewsListProps {
	heading?: string;
	news: INews[];
	pagination: IPagination;
}

export function NewsList({ heading, news, pagination }: NewsListProps) {
	const publishedNews = news.filter((item) => item.isPub);

	if (!publishedNews.length) return <EmptyState />;
	
	return (
		<>
			{heading && <HeadingDescription title={heading} />}
			<div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
				{publishedNews.map((news) => (
					<NewsCard key={news.id} news={news} />
				))}
			</div>
			<PaginationWithLinks
				page={pagination.currentPage}
				totalPages={pagination.totalPages}
			/>
		</>
	);
}
