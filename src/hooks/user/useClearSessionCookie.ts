import { authService } from "@/services";
import { useMutation } from "@tanstack/react-query";

export function useClearSessionCookie() {
	const { mutate: clearCookie } = useMutation({
		mutationKey: ["clear cookie "],
		mutationFn: () => authService.clearSessionCookie(),
	});

	return { clearCookie };
}
