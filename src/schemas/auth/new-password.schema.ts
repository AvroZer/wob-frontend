import { z } from "zod";

export const NewPasswordSchema = z
	.object({
		password: z
			.string()
			.min(8, { message: "Минимальная длина пароля 8 символов" }),
		passwordRepeat: z.string(),
	})
	.refine(data => data.password === data.passwordRepeat, {
		message: "Пароли не совпадают",
		path: ["passwordRepeat"],
	});

export type TypeNewPasswordSchema = z.infer<typeof NewPasswordSchema>;
