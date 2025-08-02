import { SITE_DESCRIPTION, SITE_NAME } from "@/shared/constants";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: SITE_NAME,
		description: SITE_DESCRIPTION,
		start_url: "/",
		display: "standalone",
		orientation: "portrait",
		background_color: "#FFFFFF",
		theme_color: "#2265F8",
		icons: [
			{
				src: "/images/favicon.svg",
				sizes: "256x256",
				type: "image/svg+xml",
			},
		],
	};
}
