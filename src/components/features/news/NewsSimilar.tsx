"use client";

import { Skeleton } from "@/components/ui";
import { useGetNewsSimilar } from "@/hooks";
import { PUBLIC_URL } from "@/shared/config";
import { formatDate, getMediaSource } from "@/shared/utils";
import Image from "next/image";
import Link from "next/link";

interface NewsSimilarProps {
	slug: string;
}

export function NewsSimilar({ slug }: NewsSimilarProps) {
	const { newsSimilar, isLoadingNewsSimilar } = useGetNewsSimilar(slug);

	return (
		<div className="space-y-4">
			<h2 className="text-xl font-bold text-muted-fg mb-4">
				Похожие новости
			</h2>
			{isLoadingNewsSimilar ? (
				<div className="flex gap-4 animate-pulse">
					<div className="relative size-24 flex-shrink-0">
						<Skeleton className="w-full h-full object-cover rounded-md" />
					</div>
					<div className="flex-1">
						<Skeleton className="h-3 w-full mb-2" />
						<Skeleton className="h-2 w-[50%] mb-2" />
						<Skeleton className="h-2 w-[75%] mb-4" />
						<Skeleton className="h-2 w-[35%]" />
					</div>
				</div>
			) : newsSimilar && newsSimilar.length > 0 ? (
				newsSimilar.map(news => (
					<Link
						key={news.id}
						href={PUBLIC_URL.news(news.category.slug, news.slug)}
						title={news.title}
					>
						<div className="flex gap-4">
							<div className="relative size-24 flex-shrink-0">
								<Image
									src={getMediaSource(news.image)}
									alt={news.title}
									fill
									className="object-cover rounded-md"
									unoptimized
									draggable={false}
								/>
							</div>
							<div className="flex-1">
								<h3 className="text-lg font-semibold text-muted-fg line-clamp-1">
									{news.title}
								</h3>
								<p className="text-sm text-muted-fg line-clamp-1">
									{news.annotation}
								</p>
								<div className="text-xs text-muted-fg mt-2">
									Опубликовано: {formatDate(news.createdAt)}
								</div>
							</div>
						</div>
					</Link>
				))
			) : (
				<div>Нет похожих новостей</div>
			)}
		</div>
	);
}
