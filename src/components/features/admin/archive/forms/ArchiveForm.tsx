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
	useCreateArchiveMutation,
	useDeleteArchiveMutation,
	useUpdateArchiveMutation,
} from "@/hooks";
import { ArchiveSchema, type TypeArchiveSchema } from "@/schemas";
import type { IArchive } from "@/shared/types";

type ArchiveFormProps = {
	archive?: IArchive;
};

export function ArchiveForm({ archive }: ArchiveFormProps) {
	const { createArchive, isLoadingCreateArchive } =
		useCreateArchiveMutation();
	const { updateArchive, isLoadingUpdateArchive } =
		useUpdateArchiveMutation();
	const { deleteArchive, isLoadingDeleteArchive } =
		useDeleteArchiveMutation();

	const isLoading =
		isLoadingCreateArchive ||
		isLoadingDeleteArchive ||
		isLoadingUpdateArchive;

	const action = archive ? "Сохранить" : "Опубликовать";

	const form = useForm<TypeArchiveSchema>({
		mode: "onChange",
		resolver: zodResolver(ArchiveSchema),
		values: {
			title: archive?.title || "",
			image: archive?.image || "",
		},
	});

	const { control, handleSubmit } = form;

	function onSubmit(body: TypeArchiveSchema) {
		if (archive) {
			updateArchive({ id: archive.id, body });
		} else {
			createArchive(body);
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
							folder="archives"
							label="Изображение архива"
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
							placeholder="Введите название архива"
							label="Название архива"
							errorMessage={error?.message}
						/>
					)}
				/>
				<Button className="w-full" type="submit">
					{action}
				</Button>
				{archive && (
					<DeleteContentModal
						heading="Удаление архива"
						message="Вы уверены, что хотите удалить архив? Это действие приведёт к необратимому удалению архива"
						onConfirm={() => deleteArchive(archive.id)}
						isLoading={isLoading}
					/>
				)}
			</div>
		</Form>
	);
}
