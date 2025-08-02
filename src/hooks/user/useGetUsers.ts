import { useQuery } from "@tanstack/react-query";
import { userService } from "@/services";

export function useGetUsers() {
	const { data: users, isLoading: isLoadingUsers } = useQuery({
		queryKey: ["get users"],
		queryFn: () => userService.getAll(),
	});

	return { users, isLoadingUsers };
}
