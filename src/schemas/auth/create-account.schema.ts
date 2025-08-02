import { z } from "zod";

export const CreateAccountSchema = z
	.object({
		username: z
			.string()
			.min(1, {
				message: "Введите имя пользователя",
			})
			.trim(),
		email: z.string().email({ message: "Некорректная эл. почта" }).trim(),
		password: z
			.string()
			.min(8, { message: "Минимальная длина пароля 8 символов" }),
		passwordRepeat: z.string(),
	})
	.refine(data => data.password === data.passwordRepeat, {
		message: "Пароли не совпадают",
		path: ["passwordRepeat"],
	});

export type TypeCreateAccountSchema = z.infer<typeof CreateAccountSchema>;
