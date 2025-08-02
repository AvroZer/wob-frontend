"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
	IconCircleCheck,
	IconLoader,
	IconLock,
	IconMail,
	IconPerson,
} from "@intentui/icons";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button, Form, Heading, Note, TextField } from "@/components/ui";
import { useCreateAccountMutation } from "@/hooks";
import { CreateAccountSchema, type TypeCreateAccountSchema } from "@/schemas";
import { PUBLIC_URL } from "@/shared/config";
import { AuthWrapper } from "../AuthWrapper";

export function CreateAccountForm() {
	const [showNote, setShowNote] = useState(false);

	const handleSuccess = () => {
		setShowNote(true);
	};

	const { create, isLoadingCreate } = useCreateAccountMutation(handleSuccess);

	const { handleSubmit, control } = useForm<TypeCreateAccountSchema>({
		resolver: zodResolver(CreateAccountSchema),
		defaultValues: {
			username: "",
			email: "",
			password: "",
			passwordRepeat: "",
		},
	});

	function onSubmit(data: TypeCreateAccountSchema) {
		create(data);
	}

	return (
		<AuthWrapper
			heading="Создание аккаунта"
			backButtonLabel="Есть учётная запись? Войти"
			backButtonHref={PUBLIC_URL.login()}
		>
			{showNote ? (
				<Note>
					<Heading
						className="mb-4 flex items-center justify-center gap-x-2"
						level={2}
					>
						<IconCircleCheck className="size-6" />
						Успешная регистрация.
					</Heading>
					<p className="text-base">
						Пожалуйста, подтвердите вашу эл. почту, чтобы
						авторизоваться на сайте. Сообщение отправлено на ваш
						почтовый ящик.
					</p>
				</Note>
			) : (
				<Form
					onSubmit={handleSubmit(onSubmit)}
					className="grid gap-y-3"
				>
					<Controller
						control={control}
						name="username"
						render={({ field, fieldState: { error } }) => (
							<TextField
								isDisabled={isLoadingCreate}
								type="text"
								prefix={<IconPerson />}
								label="Имя пользователя"
								placeholder="Иван"
								{...field}
								errorMessage={error?.message}
							/>
						)}
					/>
					<Controller
						control={control}
						name="email"
						render={({ field, fieldState: { error } }) => (
							<TextField
								isDisabled={isLoadingCreate}
								{...field}
								type="email"
								prefix={<IconMail />}
								placeholder="example@email.com"
								label="Электронная почта"
								errorMessage={error?.message}
							/>
						)}
					/>
					<Controller
						control={control}
						name="password"
						render={({ field, fieldState: { error } }) => (
							<TextField
								isDisabled={isLoadingCreate}
								{...field}
								isRevealable
								type="password"
								prefix={<IconLock />}
								placeholder="********"
								label="Пароль"
								errorMessage={error?.message}
							/>
						)}
					/>
					<Controller
						control={control}
						name="passwordRepeat"
						render={({ field, fieldState: { error } }) => (
							<TextField
								isDisabled={isLoadingCreate}
								{...field}
								isRevealable
								type="password"
								prefix={<IconLock />}
								placeholder="********"
								label="Подтвердите пароль"
								errorMessage={error?.message}
							/>
						)}
					/>
					<Button isPending={isLoadingCreate} type="submit">
						{({ isPending }) => (
							<>
								{isPending && (
									<IconLoader className="animate-spin" />
								)}
								{!isLoadingCreate && "Создать аккаунт"}
							</>
						)}
					</Button>
				</Form>
			)}
		</AuthWrapper>
	);
}
