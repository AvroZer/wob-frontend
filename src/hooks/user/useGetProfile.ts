import { useQuery } from "@tanstack/react-query";
import { authService } from "@/services";
import { useAuth } from "../useAuth";

export function useGetProfile() {
	const { isAuthenticated } = useAuth();

	const {
		data: profile,
		isLoading: isLoadingProfile,
		error,
	} = useQuery({
		queryKey: ["get profile"],
		queryFn: () => authService.me(),
		enabled: isAuthenticated,
	});

	return { profile, isLoadingProfile, error };
}
