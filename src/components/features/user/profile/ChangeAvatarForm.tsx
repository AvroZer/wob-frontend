"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { IconLoader, IconTrash } from "@intentui/icons";
import { type ChangeEvent, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import {
	Avatar,
	Button,
	FileDnD,
	Form,
	FormWrapper,
	Skeleton,
} from "@/components/ui";
import {
	useChangeAvatarMutation,
	useCurrent,
	useDeleteAvatarMutation,
} from "@/hooks";
import { type TypeUploadFileSchema, UploadFileSchema } from "@/schemas";
import { getMediaSource } from "@/shared/utils/get-media-source.util";

export function ChangeAvatarForm() {
	const { changeAvatar, isLoadingChangeAvatar } = useChangeAvatarMutation();
	const { deleteAvatar, isLoadingDeleteAvatar } = useDeleteAvatarMutation();

	const { profile, isLoadingProfile } = useCurrent();

	const inputRef = useRef<HTMLInputElement>(null);

	const { control, setValue } = useForm<TypeUploadFileSchema>({
		resolver: zodResolver(UploadFileSchema),
		values: {
			file: getMediaSource(profile?.avatar),
		},
	});

	function handleAvatarChange(e: ChangeEvent<HTMLInputElement>) {
		const file = e.target.files?.[0];
		if (file) {
			setValue("file", file);
			changeAvatar({ file });
		}
	}

	function handleDeleteAvatar() {
		deleteAvatar();
	}

	return isLoadingProfile ? (
		<ChangeAvatarFormSkeleton />
	) : (
		<FormWrapper heading="Изображение профиля" className="mb-6">
			<Form>
				<Controller
					disabled={isLoadingChangeAvatar}
					control={control}
					name="file"
					render={({ field }) => (
						<div className="px-5 pb-5">
							<div className="w-full items-center space-x-6 lg:flex">
								{profile?.avatar ? (
									<Avatar
										size="extra-large"
										src={
											field.value instanceof File
												? URL.createObjectURL(
														field.value,
													)
												: field.value
										}
										initials={profile?.username[0]}
									/>
								) : (
									<div className="space-y-3">
										<div className="flex items-center gap-x-3">
											<FileDnD
												ref={inputRef}
												onChange={handleAvatarChange}
											/>
										</div>
									</div>
								)}
								{profile?.avatar && (
									<Button
										onPress={handleDeleteAvatar}
										isPending={isLoadingDeleteAvatar}
										intent="danger"
									>
										{({ isPending }) => (
											<>
												{isPending && (
													<>
														<IconLoader className="animate-spin" />
														Удаление...
													</>
												)}
												{!isLoadingDeleteAvatar && (
													<>
														<IconTrash />
														Удалить аватар
													</>
												)}
											</>
										)}
									</Button>
								)}
							</div>
						</div>
					)}
				/>
			</Form>
		</FormWrapper>
	);
}

export function ChangeAvatarFormSkeleton() {
	return <Skeleton className="h-52 w-full" />;
}
