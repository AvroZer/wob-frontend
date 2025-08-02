"use client";

import { IconEye, IconEyeClosed, IconLoader } from "@intentui/icons";
import Link from "next/link";
import { type ReactNode, useState } from "react";
import type {
	InputProps,
	TextFieldProps as TextFieldPrimitiveProps,
} from "react-aria-components";
import {
	Button as ButtonPrimitive,
	TextField as TextFieldPrimitive,
} from "react-aria-components";
import { PUBLIC_URL } from "@/shared/config";
import { cn } from "@/shared/utils";
import type { FieldProps } from "./Field";
import { Description, FieldGroup, Input, Label } from "./Field";
import { composeTailwindRenderProps } from "./primitive";

type InputType = Exclude<InputProps["type"], "password">;

interface BaseTextFieldProps extends TextFieldPrimitiveProps, FieldProps {
	prefix?: ReactNode;
	suffix?: ReactNode;
	isPending?: boolean;
	className?: string;
	link?: string;
}

interface RevealableTextFieldProps extends BaseTextFieldProps {
	isRevealable: true;
	type: "password";
}

interface NonRevealableTextFieldProps extends BaseTextFieldProps {
	isRevealable?: never;
	type?: InputType;
}

type TextFieldProps = RevealableTextFieldProps | NonRevealableTextFieldProps;

const TextField = ({
	placeholder,
	label,
	description,
	errorMessage,
	prefix,
	suffix,
	isPending,
	className,
	isRevealable,
	type,
	link,
	...props
}: TextFieldProps) => {
	const [isPasswordVisible, setIsPasswordVisible] = useState(false);
	const inputType = isRevealable
		? isPasswordVisible
			? "text"
			: "password"
		: type;
	const handleTogglePasswordVisibility = () => {
		setIsPasswordVisible((prev) => !prev);
	};
	return (
		<TextFieldPrimitive
			type={inputType}
			{...props}
			className={composeTailwindRenderProps(
				className,
				"group flex flex-col gap-y-1",
			)}
		>
			{!props.children ? (
				<>
					<div className="flex items-center justify-between">
						{label && (
							<Label
								className={cn(
									errorMessage && "font-medium text-danger",
								)}
							>
								{label}
							</Label>
						)}
						{link && (
							<Link
								className="font-medium text-sm hover:underline"
								href={PUBLIC_URL.recovery()}
							>
								{link}
							</Link>
						)}
					</div>
					<FieldGroup
						isDisabled={props.isDisabled}
						isInvalid={!!errorMessage}
						data-loading={isPending ? "true" : undefined}
					>
						{prefix && typeof prefix === "string" ? (
							<span className="ml-2 text-muted-fg">{prefix}</span>
						) : (
							prefix
						)}
						<Input placeholder={placeholder} />
						{isRevealable ? (
							<ButtonPrimitive
								type="button"
								aria-label="Toggle password visibility"
								onPress={handleTogglePasswordVisibility}
								className="relative mr-1 grid shrink-0 place-content-center rounded-sm border-transparent outline-hidden *:data-[slot=icon]:text-muted-fg focus-visible:*:data-[slot=icon]:text-primary"
							>
								{isPasswordVisible ? (
									<IconEyeClosed />
								) : (
									<IconEye />
								)}
							</ButtonPrimitive>
						) : isPending ? (
							<IconLoader className="animate-spin" />
						) : suffix ? (
							typeof suffix === "string" ? (
								<span className="mr-2 text-muted-fg">
									{suffix}
								</span>
							) : (
								suffix
							)
						) : null}
					</FieldGroup>
					{description && <Description>{description}</Description>}
					{errorMessage && (
						<p className="font-medium text-danger text-xs">
							{errorMessage}
						</p>
					)}
				</>
			) : (
				props.children
			)}
		</TextFieldPrimitive>
	);
};

export type { TextFieldProps };
export { TextField };
