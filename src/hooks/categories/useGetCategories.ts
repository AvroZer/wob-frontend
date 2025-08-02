import { useQuery } from "@tanstack/react-query";
import { categoriesService } from "@/services";

export function useGetCategories() {
	const { data: getCategories, isLoading: isLoadingCategories } = useQuery({
		queryKey: ["get categories"],
		queryFn: () => categoriesService.getAll(),
	});

	return { getCategories, isLoadingCategories };
}
