"use client";

import { Button, Form, TextField } from "@/components/ui";
import { useCreateCommentsMutation } from "@/hooks";
import { CommentsSchema, type TypeCommentsSchema } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

interface CommentsFormProps {
	slug: string;
	parentId: string;
}

export function CommentsForm({ slug, parentId }: CommentsFormProps) {
	const { createComments, isLoadingCreateComments } =
		useCreateCommentsMutation(slug);

	const { control, handleSubmit } = useForm<TypeCommentsSchema>({
		resolver: zodResolver(CommentsSchema),
		defaultValues: {
			text: "",
			parentId: null,
		},
	});

	function onSubmit(body: TypeCommentsSchema) {
		createComments({
			...body,
			parentId: parentId || null,
		});
	}

	return (
		<Form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
			<Controller
				control={control}
				name="text"
				render={({ field, fieldState: { error } }) => (
					<TextField
						isDisabled={isLoadingCreateComments}
						{...field}
						type="text"
						placeholder="Введите комментарий"
						label="Комментарий"
						errorMessage={error?.message}
					/>
				)}
			/>
			<Button type="submit">Оставить комментарий</Button>
		</Form>
	);
}
