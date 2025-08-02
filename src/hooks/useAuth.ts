import { useAuthStore } from "@/store";

export function useAuth() {
	const isAuthenticated = useAuthStore((state) => state.theme);
	const setIsAuthenticated = useAuthStore((state) => state.setTheme);

	const auth = () => setIsAuthenticated(true);
	const exit = () => setIsAuthenticated(false);

	return { isAuthenticated, auth, exit };
}
