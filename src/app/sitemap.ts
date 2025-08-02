import { APP_URL } from "@/shared/constants";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		{
			url: APP_URL,
			lastModified: new Date().toISOString(),
			priority: 1.0,
		},
		{
			url: APP_URL + "/mir-bajkala",
			lastModified: new Date().toISOString(),
			priority: 1,
		},
		{
			url: APP_URL + "/mnogolikaya-buryatiya",
			lastModified: new Date().toISOString(),
			priority: 1,
		},
		{
			url: APP_URL + "/pilyulya",
			lastModified: new Date().toISOString(),
			priority: 1,
		},
		{
			url: APP_URL + "/ushkan",
			lastModified: new Date().toISOString(),
			priority: 1,
		},
		{
			url: APP_URL + "/account",
			lastModified: new Date().toISOString(),
			priority: 0.8,
		},
		{
			url: APP_URL + "/about-us",
			lastModified: new Date().toISOString(),
			priority: 0.8,
		},

		{
			url: APP_URL + "/books",
			lastModified: new Date().toISOString(),
			priority: 0.8,
		},
		{
			url: APP_URL + "/gallery",
			lastModified: new Date().toISOString(),
			priority: 0.8,
		},
		{
			url: APP_URL + "/archive",
			lastModified: new Date().toISOString(),
			priority: 0.8,
		},
		{
			url: APP_URL + "/price-list",
			lastModified: new Date().toISOString(),
			priority: 0.7,
		},
	];
}
