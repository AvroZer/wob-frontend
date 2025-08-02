import type { PropsWithChildren } from "react";
import { Card } from "../common/Card";

interface FormWrapperProps {
	heading: string;
	description?: string;
	className?: string;
}

export function FormWrapper({
	heading,
	description,
	children,
	className,
}: PropsWithChildren<FormWrapperProps>) {
	return (
		<Card className={className}>
			<Card.Header className="p-4">
				<Card.Title className="text-lg">{heading}</Card.Title>
				{description && (
					<Card.Description className="text-muted-fg">
						{description}
					</Card.Description>
				)}
			</Card.Header>
			<Card.Content className="p-0">{children}</Card.Content>
		</Card>
	);
}
