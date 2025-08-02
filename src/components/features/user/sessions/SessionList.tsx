import { HeadingDescription, ToggleCardSkeleton } from "@/components/ui";
import { useGetSessions } from "@/hooks";
import { useGetCurrentSession } from "@/hooks/user/useGetCurrentSession";
import { SessionItem } from "./SessionItem";

export function SessionList() {
	const { currentSession, isLoadingCurrentSession } = useGetCurrentSession();
	const { sessions, isLoadingSessions } = useGetSessions();

	return (
		<div className="space-y-6">
			<HeadingDescription title="Текущая сессия" size="sm" />
			{isLoadingCurrentSession ? (
				<ToggleCardSkeleton />
			) : (
				currentSession && (
					<SessionItem session={currentSession} isCurrentSession />
				)
			)}
			<HeadingDescription title="Активные сессии" size="sm" />
			{isLoadingSessions ? (
				Array.from({ length: 3 }).map((_, index) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
					<ToggleCardSkeleton key={index} />
				))
			) : sessions?.length ? (
				sessions?.map(session => (
					<SessionItem key={session.id} session={session} />
				))
			) : (
				<div className="text-muted-fg">Активных сессий не найдено</div>
			)}
		</div>
	);
}
