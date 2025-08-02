import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryOverview } from "@/components/features/admin";
import { categoriesService } from "@/services";

export const revalidate = 30;

type Params = Promise<{ categorySlug: string }>;

async function getCategoryBySlug(params: { categorySlug: string }) {
	const { categorySlug } = params;

	try {
		const data = await categoriesService.getBySlug(categorySlug);

		return data;
	} catch (_error) {
		return notFound();
	}
}

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { categorySlug } = await params;

	const { title, description, image } = await getCategoryBySlug({
		categorySlug,
	});

	return {
		title: title,
		description: description,
		openGraph: {
			images: [
				{
					url: image,
					alt: title,
				},
			],
		},
	};
}

export default async function CategoryPage({ params }: { params: Params }) {
	const { categorySlug } = await params;

	const category = await getCategoryBySlug({ categorySlug });
	
	return <CategoryOverview category={category} />;
}
