import type { PropsWithChildren } from "react";
import { Button } from "../../common/Button";
import { Hint } from "../Hint";

interface ToolButtonProps {
	isActive?: boolean;
	label: string;
	onClick?: () => void;
}

export function ToolButton({
	children,
	isActive,
	label,
	onClick,
}: PropsWithChildren<ToolButtonProps>) {
	return (
		<Hint label={label} placement="top">
			<Button
				intent={isActive ? "primary" : "outline"}
				size="sq-md"

				onPress={onClick}	
			>
				{children}
			</Button>
		</Hint>
	);
}
