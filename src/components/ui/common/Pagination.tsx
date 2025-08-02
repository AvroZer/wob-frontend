"use client";

import { IconArrowLeft, IconArrowRight, IconDotsHorizontal } from "@intentui/icons";
import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/shared/utils";
import { type Button, buttonStyles } from "./Button";

function Pagination({ className, ...props }: ComponentProps<"nav">) {
	return (
		<nav
			aria-label="Пагинация"
			data-slot="Пагинация"
			className={cn("mx-auto flex w-full justify-center", className)}
			{...props}
		/>
	);
}

function PaginationContent({ className, ...props }: ComponentProps<"ul">) {
	return (
		<ul
			data-slot="pagination-content"
			className={cn("flex flex-row items-center gap-1", className)}
			{...props}
		/>
	);
}

function PaginationItem({ ...props }: ComponentProps<"li">) {
	return <li data-slot="pagination-item" {...props} />;
}

type PaginationLinkProps = {
	isActive?: boolean;
} & Pick<ComponentProps<typeof Button>, "size"> &
	ComponentProps<typeof Link>;

function PaginationLink({
	className,
	isActive,
	size = "sq-md",
	...props
}: PaginationLinkProps) {
	return (
		<Link
			aria-current={isActive ? "page" : undefined}
			data-slot="pagination-link"
			data-active={isActive}
			className={cn(
				buttonStyles({
					intent: isActive ? "primary" : "outline",
					size,
				}),
				className,
			)}
			{...props}
		/>
	);
}

function PaginationPrevious({
	className,
	...props
}: ComponentProps<typeof PaginationLink>) {
	return (
		<PaginationLink
			aria-label="Go to previous page"
			size="sq-md"
			className={cn("gap-1 px-2.5 sm:pl-2.5", className)}
			{...props}
		>
			<IconArrowLeft />
		</PaginationLink>
	);
}

function PaginationNext({
	className,
	...props
}: ComponentProps<typeof PaginationLink>) {
	return (
		<PaginationLink
			aria-label="Go to next page"
			size="sq-md"
			className={cn("gap-1 px-2.5 sm:pr-2.5", className)}
			{...props}
		>
			<IconArrowRight />
		</PaginationLink>
	);
}

function PaginationEllipsis({ className, ...props }: ComponentProps<"span">) {
	return (
		<span
			aria-hidden
			data-slot="pagination-ellipsis"
			className={cn("flex size-9 items-center justify-center", className)}
			{...props}
		>
			<IconDotsHorizontal className="size-4" />
			<span className="sr-only">Больше страниц</span>
		</span>
	);
}

export {
	Pagination,
	PaginationContent,
	PaginationLink,
	PaginationItem,
	PaginationPrevious,
	PaginationNext,
	PaginationEllipsis,
};
