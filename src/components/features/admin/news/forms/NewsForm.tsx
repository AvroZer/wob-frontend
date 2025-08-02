"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import {
	Button,
	DeleteContentModal,
	FileUpload,
	Form,
	HeadingDescription,
	Label,
	Select,
	TextEditor,
	TextField,
} from "@/components/ui";
import {
	useCreateNewsMutation,
	useDeleteNewsMutation,
	useUpdateNewsMutation,
} from "@/hooks";
import { NewsSchema, type TypeNewsSchema } from "@/schemas";
import type { ICategory, INews } from "@/shared/types";

interface NewsFormProps {
	news?: INews;
	categories: ICategory[];
}

export function NewsForm({ news, categories }: NewsFormProps) {
	const { createNews, isLoadingCreateNews } = useCreateNewsMutation();
	const { updateNews, isLoadingUpdateNews } = useUpdateNewsMutation();
	const { deleteNews, isLoadingDeleteNews } = useDeleteNewsMutation();

	const isLoading =
		isLoadingCreateNews || isLoadingDeleteNews || isLoadingUpdateNews;

	const title = news ? "Изменить данные" : "Создание новости";
	const description = news ? "Изменить данные о новости" : "";

	const { control, handleSubmit } = useForm<TypeNewsSchema>({
		mode: "onChange",
		resolver: zodResolver(NewsSchema),
		values: {
			title: news?.title || "",
			annotation: news?.annotation || "",
			description: news?.description || "",
			categoryId: news?.category?.id || "",
			image: news?.image || "",
		},
	});

	function onSubmit(body: TypeNewsSchema) {
		if (news) {
			updateNews({ id: news.id, body });
		} else {
			createNews(body);
		}
	}

	return (
		<>
			<div className="mb-6 flex items-center justify-between">
				<HeadingDescription title={title} description={description} />
				<div className="flex items-center gap-x-4">
					{news && (
						<DeleteContentModal
							heading="Удаление новости"
							message="Вы уверены, что хотите удалить новость? Это действие приведёт к необратимому удалению новости"
							onConfirm={() => deleteNews(news.id)}
							isLoading={isLoading}
						/>
					)}
				</div>
			</div>
			<Form onSubmit={handleSubmit(onSubmit)} className="flex gap-x-6">
				<div className="w-1/3 rounded-lg border p-4">
					<Controller
						control={control}
						name="image"
						render={({ field, fieldState: { error } }) => (
							<FileUpload
								{...field}
								folder="news"
								label="Изображение новости"
								onChange={field.onChange}
								value={field.value}
								errorMessage={error?.message}
								isDisabled={isLoading}
							/>
						)}
					/>
				</div>
				<div className="w-full space-y-3 rounded-lg border p-4">
					<Controller
						control={control}
						name="title"
						render={({ field, fieldState: { error } }) => (
							<TextField
								isDisabled={isLoading}
								{...field}
								type="text"
								placeholder="Введите название новости"
								label="Название новости"
								errorMessage={error?.message}
							/>
						)}
					/>
					<Controller
						control={control}
						name="annotation"
						render={({ field, fieldState: { error } }) => (
							<TextField
								isDisabled={isLoading}
								{...field}
								type="text"
								placeholder="Введите аннотацию новости"
								label="Аннотация"
								errorMessage={error?.message}
							/>
						)}
					/>
					<Controller
						control={control}
						name="categoryId"
						render={({ field, fieldState: { error } }) => (
							<Select
								onSelectionChange={field.onChange}
								defaultSelectedKey={field.value}
								isDisabled={isLoading}
								label="Категория"
								placeholder="Выберите категорию"
								errorMessage={error?.message}
							>
								<Select.Trigger />
								<Select.List items={categories}>
									{(category) => (
										<Select.Option
											key={category.id}
											value={{ id: category.id }}
											textValue={category.title}
										>
											{category.title}
										</Select.Option>
									)}
								</Select.List>
							</Select>
						)}
					/>
					<Controller
						control={control}
						name="description"
						render={({ field, fieldState: { error } }) => (
							<>
								<Label>Описание новости</Label>
								<TextEditor
									value={field.value}
									onChange={field.onChange}
								/>
								{error && (
									<p className="font-medium text-danger text-xs">
										{error.message}
									</p>
								)}
							</>
						)}
					/>
					<div className="flex justify-end">
						<Button type="submit">Сохранить</Button>
					</div>
				</div>
			</Form>
		</>
	);
}
