import type { ReactNode } from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/shared/utils";

const headingSizes = tv({
	variants: {
		size: {
			sm: "text-lg",
			default: "text-2xl",
			lg: "text-4xl",
			xl: "text-5xl",
		},
	},
	defaultVariants: {
		size: "default",
	},
});

interface HeadingDescription extends VariantProps<typeof headingSizes> {
	title: string;
	description?: string;
	rightContent?: ReactNode;
}

export function HeadingDescription({
	size,
	title,
	description,
	rightContent,
}: HeadingDescription) {
	return (
		<div className="flex items-center justify-between">
			<div className="flex flex-col space-y-2">
				<h1
					className={cn(
						"font-semibold text-fg",
						headingSizes({ size }),
					)}
				>
					{title}
				</h1>
				{description && <p className="text-muted-fg">{description}</p>}
			</div>
			<div>{rightContent}</div>
		</div>
	);
}
