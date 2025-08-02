import { z } from "zod";

export const ChangePasswordSchema = z
	.object({
		oldPassword: z.string().min(1, { message: "Введите текущий пароль" }),
		newPassword: z
			.string()
			.min(8, { message: "Минимальная длина пароля 8 символов" }),
		passwordRepeat: z.string(),
	})
	.refine(data => data.newPassword === data.passwordRepeat, {
		message: "Пароли не совпадают",
		path: ["passwordRepeat"],
	});

export type TypeChangePasswordSchema = z.infer<typeof ChangePasswordSchema>;
