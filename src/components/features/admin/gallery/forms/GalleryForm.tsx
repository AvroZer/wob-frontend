"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import {
	Button,
	DeleteContentModal,
	FileUpload,
	Form,
	TextField,
} from "@/components/ui";
import {
	useCreateGalleryMutation,
	useDeleteGalleryMutation,
	useUpdateGalleryMutation,
} from "@/hooks";
import { GallerySchema, type TypeGallerySchema } from "@/schemas";
import type { IGallery } from "@/shared/types";

type GalleryFormProps = {
	gallery?: IGallery;
};

export function GalleryForm({ gallery }: GalleryFormProps) {
	const { createGallery, isLoadingCreateGallery } =
		useCreateGalleryMutation();
	const { updateGallery, isLoadingUpdateGallery } =
		useUpdateGalleryMutation();
	const { deleteGallery, isLoadingDeleteGallery } =
		useDeleteGalleryMutation();

	const isLoading =
		isLoadingCreateGallery ||
		isLoadingDeleteGallery ||
		isLoadingUpdateGallery;

	const action = gallery ? "Сохранить" : "Опубликовать";

	const form = useForm<TypeGallerySchema>({
		mode: "onChange",
		resolver: zodResolver(GallerySchema),
		values: {
			title: gallery?.title || "",
			image: gallery?.image || "",
		},
	});

	const { control, handleSubmit } = form;

	function onSubmit(body: TypeGallerySchema) {
		if (gallery) {
			updateGallery({ id: gallery.id, body });
		} else {
			createGallery(body);
		}
	}

	return (
		<Form onSubmit={handleSubmit(onSubmit)}>
			<div className="flex flex-col space-y-4">
				<Controller
					control={control}
					name="image"
					render={({ field, fieldState: { error } }) => (
						<FileUpload
							{...field}
							folder="gallery"
							label="Изображение галереи"
							errorMessage={error?.message}
							isDisabled={isLoading}
							onChange={field.onChange}
							value={field.value}
						/>
					)}
				/>
				<Controller
					control={control}
					name="title"
					render={({ field, fieldState: { error } }) => (
						<TextField
							isDisabled={isLoading}
							{...field}
							type="text"
							placeholder="Введите название изображения"
							label="Название изображения"
							errorMessage={error?.message}
						/>
					)}
				/>
				<Button className="w-full" type="submit">
					{action}
				</Button>
				{gallery && (
					<DeleteContentModal
						heading="Удаление изображения"
						message="Вы уверены, что хотите удалить изображение из галереи? Это действие приведёт к необратимому удалению изображения"
						onConfirm={() => deleteGallery(gallery.id)}
						isLoading={isLoading}
					/>
				)}
			</div>
		</Form>
	);
}
