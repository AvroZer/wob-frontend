import { IconEye } from "@intentui/icons";
import parse from "html-react-parser";
import Image from "next/image";
import { Separator } from "react-aria-components";
import { Badge, Button, Modal, Skeleton } from "@/components/ui";
import { formatDate, getMediaSource } from "@/shared/utils";

interface PreviewNewsButtonProps {
	title?: string;
	annotation?: string;
	description?: string;
	image?: string;
	category?: string;
}

export function PreviewNewsButton({
	title = "Заголовок новости",
	annotation = "Краткое описание новости",
	description = "Полное описание новости",
	image,
	category = "Категория",
}: PreviewNewsButtonProps) {
	console.log(image);
	return (
		<Modal>
			<Button intent="outline">
				<IconEye />
				Превью
			</Button>
			<Modal.Content size="full">
				<div className="border-b px-4 py-2">
					<p className="font-bold text-lg text-muted-fg">
						Превью новости
					</p>
					<div className="text-muted-fg text-sm">
						Так пользователи будут видеть новость
					</div>
				</div>
				<div className="overflow-y-auto px-4 py-8 sm:px-6 lg:px-8">
					<div className="mx-auto grid max-w-full grid-cols-1 gap-8 md:grid-cols-[3fr_1fr]">
						<div className="overflow-hidden rounded-lg border-1 shadow-md">
							<div className="relative h-[620px]">
								{image ? (
									<Image
										src={getMediaSource(image)}
										alt={title}
										className="h-full w-full object-cover"
										fill
										unoptimized
										draggable={false}
									/>
								) : (
									<div className="flex h-full w-full items-center justify-center bg-gray-200">
										<span className="text-muted-fg">
											Изображение отсутствует
										</span>
									</div>
								)}
							</div>
							<Separator />
							<div className="p-6">
								<div className="my-2 flex items-center justify-between text-muted-fg text-sm">
									<Badge intent="primary">
										{category.toUpperCase()}
									</Badge>
									<Badge intent="primary">
										Опубликовано: {formatDate(new Date())}
									</Badge>
								</div>
								<h1 className="mb-4 font-bold text-3xl text-muted-fg">
									{title}
								</h1>
								<p className="mb-6 text-lg text-muted-fg">
									{annotation}
								</p>
								<div className="text-pretty text-base text-muted-fg leading-relaxed">
									{parse(description)}
								</div>
							</div>
						</div>
						<div className="sticky top-0 hidden space-y-6 self-start md:block">
							<Skeleton className="h-36" />
							<Skeleton className="h-36" />
							<Skeleton className="h-36" />
						</div>
					</div>
				</div>
			</Modal.Content>
		</Modal>
	);
}
