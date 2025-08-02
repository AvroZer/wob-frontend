import { z } from "zod";

export const ResetPasswordSchema = z.object({
	email: z.string().email({ message: "Некорректная эл. почта" }).trim(),
});

export type TypeResetPasswordSchema = z.infer<typeof ResetPasswordSchema>;
