"use client";
import { Button } from "@/components/ui";
import type { IComments } from "@/shared/types";

interface CommentsListProps {
	comments: IComments[];
	onReply: (parentId: string) => void;
}

export function CommentsList({ comments, onReply }: CommentsListProps) {
	// Рекурсивная функция для отображения комментариев
	const renderComments = (commentsList: IComments[]) => {
		return (
			<ul className="space-y-4">
				{commentsList.map((comment) => (
					<li
						key={comment.id}
						className="rounded-lg border bg-gray-50 p-4"
					>
						<div>
							<p className="font-medium text-gray-800">
								{comment.text}
							</p>
							<div className="mt-2 flex gap-2">
								<Button
									intent="secondary"
									className="text-blue-500 hover:underline"
									onPress={() => onReply(comment.id)}
								>
									Ответить
								</Button>
							</div>
						</div>
						{/* Рекурсивно отображаем дочерние комментарии */}
						{comment.children && comment.children.length > 0 && (
							<div className="mt-4 ml-6 border-l pl-4">
								{renderComments(comment.children)}
							</div>
						)}
					</li>
				))}
			</ul>
		);
	};

	return <>{renderComments(comments)}</>;
}
