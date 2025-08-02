import type { PropsWithChildren } from "react";
import { Tooltip } from "../common/Tooltip";

interface HintProps {
	label: string;
	placement?: "top" | "right" | "bottom" | "left";
}

export function Hint({
	children,
	label,
	placement,
}: PropsWithChildren<HintProps>) {
	return (
		<Tooltip delay={0} closeDelay={100}>
			{children}
			<Tooltip.Content className="bg-secondary" placement={placement}>
				<p className="font-semibold">{label}</p>
			</Tooltip.Content>
		</Tooltip>
	);
}
