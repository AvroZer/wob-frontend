import Image from "next/image";
import { getMediaSource } from "@/shared/utils";

interface NewsImageProps {
	url: string | null | undefined;
}

export function NewsImage({ url }: NewsImageProps) {
	return (
		<div className="relative size-72 w-full cursor-pointer rounded-lg">
			{url && (
				<Image
					src={getMediaSource(url)}
					alt=""
					fill
					draggable={false}
					unoptimized={true}
					className="object-cover"
				/>
			)}
		</div>
	);
}
