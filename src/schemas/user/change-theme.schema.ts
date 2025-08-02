import { z } from "zod";

export const ChangeThemeSchema = z.object({
	theme: z.enum(["light", "dark"]),
});

export type TypeChangeThemeSchema = z.infer<typeof ChangeThemeSchema>;
