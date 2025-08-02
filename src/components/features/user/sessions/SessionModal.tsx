import { Modal } from "@/components/ui";
import type { ISessionMetadata } from "@/shared/types";
import { formatDate } from "@/shared/utils";
import { Placemark, Map as YMap, YMaps } from "@pbe/react-yandex-maps";
import type { PropsWithChildren } from "react";
import { Separator } from "react-aria-components";

interface SessionModalProps {
	session: ISessionMetadata;
}

export function SessionModal({
	session,
	children,
}: PropsWithChildren<SessionModalProps>) {
	const center = [
		session.metadata.location.latitude,
		session.metadata.location.longitude,
	];

	return (
		<Modal>
			{children}
			<Modal.Content isBlurred>
				<Modal.Header>
					<Modal.Title className="text-xl">
						Информация о сессии
					</Modal.Title>
				</Modal.Header>
				<Modal.Body>
					<div className="space-y-3">
						<div className="flex items-center">
							<span className="font-medium">Устройство:</span>
							<span className="ml-2 text-muted-fg">
								{session.metadata.device.browser},{" "}
								{session.metadata.device.os}
							</span>
						</div>
						<div className="flex items-center">
							<span className="font-medium">Местоположение:</span>
							<span className="ml-2 text-muted-fg">
								{session.metadata.location.country},{" "}
								{session.metadata.location.city}
							</span>
						</div>
						<div className="flex items-center">
							<span className="font-medium">IP-адрес:</span>
							<span className="ml-2 text-muted-fg">
								{session.metadata.ip}
							</span>
						</div>
						<div className="flex items-center">
							<span className="font-medium">Дата создания:</span>
							<span className="ml-2 text-muted-fg">
								{formatDate(session.createdAt, true)}
							</span>
						</div>
					</div>
				</Modal.Body>
				<Separator />
				<Modal.Footer>
					<YMaps>
						<div
							style={{
								width: "100%",
								height: "300px",
							}}
						>
							<YMap
								defaultState={{ center, zoom: 11 }}
								width="100%"
								height="100%"
							>
								<Placemark geometry={center} />
							</YMap>
						</div>
					</YMaps>
				</Modal.Footer>
			</Modal.Content>
		</Modal>
	);
}
