"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { IconLoader, IconLock, IconPerson } from "@intentui/icons";
import { Controller, useForm } from "react-hook-form";
import { Button, Form, TextField } from "@/components/ui";
import { useLoginMutation } from "@/hooks";
import { LoginSchema, type TypeLoginSchema } from "@/schemas";
import { PUBLIC_URL } from "@/shared/config";
import { AuthWrapper } from "../AuthWrapper";

export function LoginForm() {
	const { login, isLoadingLogin } = useLoginMutation();

	const { handleSubmit, control } = useForm<TypeLoginSchema>({
		resolver: zodResolver(LoginSchema),
		defaultValues: {
			login: "",
			password: "",
		},
	});

	function onSubmit(data: TypeLoginSchema) {
		login(data);
	}

	return (
		<AuthWrapper
			heading="Вход в аккаунт"
			backButtonLabel="Нет аккаунта? Создать"
			backButtonHref={PUBLIC_URL.create()}
		>
			<Form onSubmit={handleSubmit(onSubmit)} className="grid gap-y-3">
				<Controller
					control={control}
					name="login"
					render={({ field }) => (
						<TextField
							isDisabled={isLoadingLogin}
							isRequired
							type="text"
							prefix={<IconPerson />}
							label="Имя пользователя или эл. почта"
							placeholder="Иван"
							{...field}
						/>
					)}
				/>
				<Controller
					control={control}
					name="password"
					render={({ field }) => (
						<TextField
							isDisabled={isLoadingLogin}
							isRequired
							isRevealable
							{...field}
							prefix={<IconLock />}
							type="password"
							placeholder="********"
							label="Пароль"
							link="Забыли пароль?"
						/>
					)}
				/>
				<Button isPending={isLoadingLogin} type="submit">
					{({ isPending }) => (
						<>
							{isPending && (
								<IconLoader className="animate-spin" />
							)}
							{!isLoadingLogin && "Войти"}
						</>
					)}
				</Button>
			</Form>
		</AuthWrapper>
	);
}
