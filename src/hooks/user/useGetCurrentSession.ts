import { userService } from "@/services";
import { useQuery } from "@tanstack/react-query";

export function useGetCurrentSession() {
	const { data: currentSession, isLoading: isLoadingCurrentSession } =
		useQuery({
			queryKey: ["get current session"],
			queryFn: () => userService.currentSession(),
		});

	return { currentSession, isLoadingCurrentSession };
}
