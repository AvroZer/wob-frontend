import { userService } from "@/services";
import { useQuery } from "@tanstack/react-query";

export function useGetSessions() {
	const { data: sessions, isLoading: isLoadingSessions } =
		useQuery({
			queryKey: ["get sessions"],
			queryFn: () => userService.sessions(),
		});

	return { sessions, isLoadingSessions };
}
