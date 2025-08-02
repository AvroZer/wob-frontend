import type { ElementType, PropsWithChildren, ReactNode } from "react";
import type { IconType } from "react-icons/lib";
import { cn } from "@/shared/utils";
import { Card } from "../common/Card";

interface CardContainerProps {
	heading: string;
	description?: string;
	Icon?: IconType | ElementType;
	isRightContentFull?: boolean;
	rightContent?: ReactNode;
}

export function CardContainer({
	heading,
	description,
	Icon,
	isRightContentFull,
	rightContent,
	children,
}: PropsWithChildren<CardContainerProps>) {
	return (
		<Card className="p-4">
			<div className="flex items-center justify-between">
				<div className="flex flex-row items-center gap-x-4">
					{Icon && (
						<div className="rounded-full bg-foreground p-2.5">
							<Icon className="size-7 text-secondary-fg" />
						</div>
					)}
					<div className="space-y-1">
						<h2 className="font-semibold tracking-wide">
							{heading}
						</h2>
						{description && (
							<p className="max-w-4xl text-muted-foreground text-sm">
								{description}
							</p>
						)}
					</div>
				</div>
				{rightContent && (
					<div className={cn(isRightContentFull && "ml-6 w-full")}>
						{rightContent}
					</div>
				)}
			</div>
			{children && <div className="mt-4">{children}</div>}
		</Card>
	);
}
