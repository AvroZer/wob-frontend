"use client";

import { IconLoader } from "@intentui/icons";
import { useState } from "react";
import { Card } from "@/components/ui";
import { useGetComments } from "@/hooks";
import type { INews } from "@/shared/types";
import { CommentsForm } from "./CommentsForm";
import { CommentsList } from "./CommentsList";

interface NewsCommentsProps {
	news: INews;
}

export function NewsComments({ news }: NewsCommentsProps) {
	const [parentId, setParentId] = useState<string | null>(null);
	const { comments, isLoadingComments } = useGetComments(news.slug);

	const handleReply = (id: string) => setParentId(id);

	return (
		<Card className="mt-6 p-6">
			<Card.Header className="border-b pb-4 font-bold text-lg">
				Комментарии
			</Card.Header>

			<CommentsForm slug={news.slug} parentId={parentId} />

			{isLoadingComments ? (
				<div className="flex justify-center py-6">
					<IconLoader className="animate-spin" />
				</div>
			) : (
				<CommentsList comments={comments} onReply={handleReply} />
			)}
		</Card>
	);
}
