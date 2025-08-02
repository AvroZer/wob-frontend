import { z } from "zod";

export const ChangeUserInfoSchema = z.object({
	username: z.string().min(1, { message: "Введите имя пользователя" }),
});

export type TypeChangeUserInfoSchema = z.infer<typeof ChangeUserInfoSchema>;
