"use client";

import { useSearchParams } from "next/navigation";
import InfiniteScroll from "react-infinite-scroll-component";
import { HeadingDescription } from "@/components/ui";
import { useGetNews } from "@/hooks";
import type { INews } from "@/shared/types";
import { NewsCardSkeleton } from "./NewsCard";
import { NewsList } from "./NewsList";

interface NewsContentProps {
	news: INews[];
}

export function NewsContent({ news }: NewsContentProps) {
	const searchParams = useSearchParams();
	const searchTerm = searchParams.get("searchTerm") || undefined;

	const { getNews, isLoadingNews, meta } = useGetNews({
		searchTerm,
		take: 12,
		skip: 0,
	});

	const fetchMoreNews = async () => {
		if (!meta.hasNextPage) return;
		await fetchNextPage();
	};

	return (
		<>
			<HeadingDescription
				title={
					searchTerm ? `Поиск по запросу: "${searchTerm}"` : "Новости"
				}
			/>
			<InfiniteScroll
				dataLength={getNews.length}
				next={fetchMoreNews}
				hasMore={meta.hasNextPage}
				loader={
					<div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
						{Array.from({ length: 12 }).map((_, index) => (
							// biome-ignore lint/suspicious/noArrayIndexKey: <static>
							<NewsCardSkeleton key={index} />
						))}
					</div>
				}
			>
				<NewsList news={news} />
			</InfiniteScroll>
		</>
	);
}
