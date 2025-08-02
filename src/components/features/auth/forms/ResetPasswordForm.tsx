"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { IconCircleCheck, IconLoader, IconMail } from "@intentui/icons";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button, Form, Heading, Note, TextField } from "@/components/ui";
import { useResetPasswordMutation } from "@/hooks";
import { ResetPasswordSchema, type TypeResetPasswordSchema } from "@/schemas";
import { PUBLIC_URL } from "@/shared/config";
import { AuthWrapper } from "../AuthWrapper";

export function ResetPasswordForm() {
	const [showNote, setShowNote] = useState(false);

	const handleSuccess = () => {
		setShowNote(true);
	};

	const { resetPassword, isLoadingResetPassword } =
		useResetPasswordMutation(handleSuccess);

	const { handleSubmit, control } = useForm<TypeResetPasswordSchema>({
		resolver: zodResolver(ResetPasswordSchema),
		defaultValues: {
			email: "",
		},
	});

	function onSubmit(data: TypeResetPasswordSchema) {
		resetPassword(data);
	}

	return (
		<AuthWrapper
			heading="Сброс пароля"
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
						Ссылка отправлена.
					</Heading>
					<p className="text-base">
						На вашу почту отправлена ссылка для сброса пароля.
					</p>
				</Note>
			) : (
				<Form
					onSubmit={handleSubmit(onSubmit)}
					className="grid gap-y-3"
				>
					<Controller
						control={control}
						name="email"
						render={({ field, fieldState: { error } }) => (
							<TextField
								{...field}
								type="email"
								isDisabled={isLoadingResetPassword}
								prefix={<IconMail />}
								placeholder="example@email.com"
								label="Электронная почта"
								errorMessage={error?.message}
							/>
						)}
					/>
					<Button isPending={isLoadingResetPassword} type="submit">
						{({ isPending }) => (
							<>
								{isPending && (
									<IconLoader className="animate-spin" />
								)}
								{!isLoadingResetPassword && "Сбросить пароль"}
							</>
						)}
					</Button>
				</Form>
			)}
		</AuthWrapper>
	);
}
