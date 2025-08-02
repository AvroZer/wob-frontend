import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { archiveService } from "@/services";

export function useGetArchiveById() {
	const { archiveId } = useParams<{ archiveId: string }>();

	const { data: getArchiveById, isLoading: isLoadingArchiveById } = useQuery({
		queryKey: ["get archive by id"],
		queryFn: () => archiveService.getById(archiveId),
	});

	return { getArchiveById, isLoadingArchiveById };
}
