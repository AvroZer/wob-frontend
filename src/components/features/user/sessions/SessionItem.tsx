import { Button, CardContainer, ConfirmModal } from "@/components/ui";
import { useDeleteSession } from "@/hooks";
import type { ISessionMetadata } from "@/shared/types";
import { getBrowserIcon } from "@/shared/utils";
import { SessionModal } from "./SessionModal";

interface SessionItemProps {
	session: ISessionMetadata;
	isCurrentSession?: boolean;
}

export function SessionItem({ session, isCurrentSession }: SessionItemProps) {
	const Icon = getBrowserIcon(session.metadata.device.browser);

	const { deleteSession, isLoadingDeleteSession } = useDeleteSession();

	function handleDelete() {
		deleteSession(session.id);
	}

	return (
		<CardContainer
			heading={`${session.metadata.device.browser}, ${session.metadata.device.os}`}
			description={`${session.metadata.location.country}, ${session.metadata.location.city}`}
			Icon={Icon}
			rightContent={
				<div className="flex items-center gap-x-4">
					{!isCurrentSession && (
						<ConfirmModal
							heading="Удаление сессии"
							message="Вы уверены, что хотите удалить эту сессию? Это действие приведёт к необратимому удалению сессии на этом устройстве и завершит все активные действия, связанные с ним"
							onConfirm={handleDelete}
						>
							Удалить
						</ConfirmModal>
					)}
					<SessionModal session={session}>
						<Button>Подробнее</Button>
					</SessionModal>
				</div>
			}
		/>
	);
}
