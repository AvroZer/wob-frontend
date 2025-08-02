"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { IconLoader, IconLock } from "@intentui/icons";
import { Controller, useForm } from "react-hook-form";
import { Button, Form, TextField } from "@/components/ui";
import { useNewPasswordMutation } from "@/hooks";
import { NewPasswordSchema, type TypeNewPasswordSchema } from "@/schemas";
import { PUBLIC_URL } from "@/shared/config";
import { AuthWrapper } from "../AuthWrapper";

export function NewPasswordForm() {
	const { newPassword, isLoadingNewPassword } = useNewPasswordMutation();

	const { handleSubmit, control } = useForm<TypeNewPasswordSchema>({
		resolver: zodResolver(NewPasswordSchema),
		defaultValues: {
			password: "",
			passwordRepeat: "",
		},
	});

	function onSubmit(data: TypeNewPasswordSchema) {
		newPassword(data);
	}

	return (
		<AuthWrapper
			heading="Восстановление пароля"
			backButtonLabel="Есть учётная запись? Войти"
			backButtonHref={PUBLIC_URL.login()}
		>
			<Form onSubmit={handleSubmit(onSubmit)} className="grid gap-y-3">
				<Controller
					control={control}
					name="password"
					render={({ field, fieldState: { error } }) => (
						<TextField
							isDisabled={isLoadingNewPassword}
							{...field}
							isRevealable
							type="password"
							prefix={<IconLock />}
							placeholder="********"
							label="Новый пароль"
							errorMessage={error?.message}
						/>
					)}
				/>
				<Controller
					control={control}
					name="passwordRepeat"
					render={({ field, fieldState: { error } }) => (
						<TextField
							isDisabled={isLoadingNewPassword}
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
				<Button isPending={isLoadingNewPassword} type="submit">
					{({ isPending }) => (
						<>
							{isPending && (
								<IconLoader className="animate-spin" />
							)}
							{!isLoadingNewPassword && "Изменить пароль"}
						</>
					)}
				</Button>
			</Form>
		</AuthWrapper>
	);
}
