import { zodResolver } from "@hookform/resolvers/zod";
import { IconLoader, IconPerson } from "@intentui/icons";
import { Controller, useForm } from "react-hook-form";
import {
    Button,
    Form,
    FormWrapper,
    Skeleton,
    TextField,
} from "@/components/ui";
import { useChangeUserInfoMutation, useCurrent } from "@/hooks";
import { ChangeUserInfoSchema, type TypeChangeUserInfoSchema } from "@/schemas";

export function ChangeUserInfoForm() {
	const { changeUserInfo, isLoadingChangeUserInfo } =
		useChangeUserInfoMutation();
	const { profile, isLoadingProfile } = useCurrent();

	const { control, handleSubmit } = useForm<TypeChangeUserInfoSchema>({
		resolver: zodResolver(ChangeUserInfoSchema),
		values: {
			username: profile?.username ?? "",
		},
	});

	function onSubmit(body: TypeChangeUserInfoSchema) {
		changeUserInfo(body);
	}

	return isLoadingProfile ? (
		<ChangeUserInfoFormSkeleton />
	) : (
		<FormWrapper heading="Настройки профиля">
			<Form onSubmit={handleSubmit(onSubmit)} className="grid gap-y-3">
				<Controller
					control={control}
					name="username"
					render={({ field, fieldState: { error } }) => (
						<TextField
							className="px-5 pb-3"
							isDisabled={isLoadingChangeUserInfo}
							type="text"
							prefix={<IconPerson />}
							label="Имя пользователя"
							placeholder="Иван"
							{...field}
							errorMessage={error?.message}
						/>
					)}
				/>
				<div className="flex justify-end p-5">
					<Button isPending={isLoadingChangeUserInfo} type="submit">
						{({ isPending }) => (
							<>
								{isPending && (
									<IconLoader className="animate-spin" />
								)}
								{!isLoadingChangeUserInfo && "Сохранить"}
							</>
						)}
					</Button>
				</div>
			</Form>
		</FormWrapper>
	);
}

export function ChangeUserInfoFormSkeleton() {
	return <Skeleton className="h-96 w-full" />;
}
