import { For } from "solid-js";
import type { ProjectType } from "~/types/project";
import { formatDateMDY } from "~/lib/formatDate";

type ProjectCardProps = {
	project: ProjectType;
	onTagClick: (tag: string) => void;
};

export default function ProjectCard(props: ProjectCardProps) {
	const hasLiveSite = () => Boolean(props.project.websiteUrl);
	// Cards link to the details page, or straight to the live site when there's no write-up
	const hasDetailsPage = () => Boolean(props.project.pageContent?.length) || !hasLiveSite();
	const primaryHref = () => (hasDetailsPage() ? `/projects/${props.project.slug}` : props.project.websiteUrl);
	const primaryLinkProps = () => (hasDetailsPage() ? {} : { target: "_blank", rel: "noopener noreferrer" });

	return (
		<article
			class="flex w-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
			<a
				href={primaryHref()}
				title={hasDetailsPage() ? `View details for ${props.project.name}` : `Visit live site for ${props.project.name}`}
				class="block overflow-hidden"
				{...primaryLinkProps()}
			>
				<img
					src={props.project.thumbnail}
					alt=""
					loading="lazy"
					class="aspect-square w-full max-h-56 object-cover object-top origin-top transition-transform duration-200 hover:scale-105"
				/>
			</a>

			<div class="flex flex-1 flex-col gap-3 p-4">
				<a href={primaryHref()} {...primaryLinkProps()}>
					<h2 class="text-lg font-semibold text-gray-900 hover:underline">
						{props.project.name}
					</h2>
				</a>

				<div class="flex gap-2 text-sm text-gray-600">
					Created {formatDateMDY(props.project.datePublished)}
				</div>

				<p class="line-clamp-3 text-sm text-gray-600">
					{props.project.description}
				</p>

				{/* Tags + links pinned to the card bottom so they line up across a row */}
				<div class="mt-auto flex flex-col gap-3">
					<ul class="flex flex-wrap gap-1.5" aria-label="Tech stack">
						<For each={props.project.stack}>
							{(tech) => (
								<li>
									<button
										type="button"
										title={`Filter by ${tech}`}
										onClick={() => props.onTagClick(tech)}
										class="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600 hover:bg-gray-200 hover:text-gray-900 hover:cursor-pointer"
									>
										{tech}
									</button>
								</li>
							)}
						</For>
					</ul>

					<div class="flex gap-4 pt-2 text-sm">
						{props.project.repoUrl && (
							<a
								href={props.project.repoUrl}
								target="_blank"
								rel="noopener noreferrer"
								title={`View ${props.project.name} source on GitHub`}
								aria-label={`View ${props.project.name} source code on GitHub, opens in a new tab`}
								class="font-bold text-gray-700 hover:text-gray-900 hover:underline"
							>
								Source
							</a>
						)}

						{hasLiveSite() && (
							<a
								href={props.project.websiteUrl}
								target="_blank"
								rel="noopener noreferrer"
								title={`Visit live site for ${props.project.name}`}
								aria-label={`Visit live site for ${props.project.name}, opens in a new tab`}
								class="font-bold text-gray-700 hover:text-gray-900 hover:underline"
							>
								Live Site
							</a>
						)}

						{hasDetailsPage() && (
							<a
								href={`/projects/${props.project.slug}`}
								title={`View details for ${props.project.name}`}
								aria-label={`View details for ${props.project.name}`}
								class="font-bold text-gray-700 hover:text-gray-900 hover:underline"
							>
								View Details
							</a>
						)}
					</div>
				</div>
			</div>
		</article>
	);
}
