import { zodResolver } from "@hookform/resolvers/zod";
import { IconLoader, IconLock } from "@intentui/icons";
import { Controller, useForm } from "react-hook-form";
import {
    Button,
    Form,
    FormWrapper,
    Skeleton,
    TextField,
} from "@/components/ui";
import { useChangePasswordMutation, useCurrent } from "@/hooks";
import { ChangePasswordSchema, type TypeChangePasswordSchema } from "@/schemas";

export function ChangePasswordForm() {
	const { changePassword, isLoadingChangePassword } =
		useChangePasswordMutation();
	const { profile, isLoadingProfile } = useCurrent();

	const { control, handleSubmit } = useForm<TypeChangePasswordSchema>({
		resolver: zodResolver(ChangePasswordSchema),
		defaultValues: {
			oldPassword: "",
			newPassword: "",
			passwordRepeat: "",
		},
	});

	function onSubmit(body: TypeChangePasswordSchema) {
		changePassword(body);
	}

	return isLoadingProfile ? (
		<ChangePasswordFormSkeleton />
	) : (
		<FormWrapper heading="Пароль от аккаунта">
			<Form onSubmit={handleSubmit(onSubmit)} className="grid gap-y-3">
				<Controller
					control={control}
					name="oldPassword"
					render={({ field, fieldState: { error } }) => (
						<TextField
							className="px-5 pb-3"
							isDisabled={isLoadingChangePassword}
							type="password"
							isRevealable
							prefix={<IconLock />}
							label="Текущий пароль"
							placeholder="********"
							{...field}
							errorMessage={error?.message}
						/>
					)}
				/>
				<Controller
					control={control}
					name="newPassword"
					render={({ field, fieldState: { error } }) => (
						<TextField
							className="px-5 pb-3"
							isDisabled={isLoadingChangePassword}
							type="password"
							isRevealable
							prefix={<IconLock />}
							label="Новый пароль"
							placeholder="********"
							{...field}
							errorMessage={error?.message}
						/>
					)}
				/>
				<Controller
					control={control}
					name="passwordRepeat"
					render={({ field, fieldState: { error } }) => (
						<TextField
							className="px-5 pb-3"
							isDisabled={isLoadingChangePassword}
							type="password"
							isRevealable
							prefix={<IconLock />}
							label="Подтвердите пароль"
							placeholder="********"
							{...field}
							errorMessage={error?.message}
						/>
					)}
				/>
				<div className="flex justify-end p-5">
					<Button isPending={isLoadingChangePassword} type="submit">
						{({ isPending }) => (
							<>
								{isPending && (
									<IconLoader className="animate-spin" />
								)}
								{!isLoadingChangePassword && "Сохранить"}
							</>
						)}
					</Button>
				</div>
			</Form>
		</FormWrapper>
	);
}

export function ChangePasswordFormSkeleton() {
	return <Skeleton className="h-96 w-full" />;
}
