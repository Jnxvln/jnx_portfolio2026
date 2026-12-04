import { useParams } from "@solidjs/router";
import { createMemo, For, Show } from "solid-js";
import PageMeta from "~/components/PageMeta";
import PageTitle from "~/components/PageTitle";
import NotFoundContent from "~/components/NotFoundContent";
import ZoomableImage from "~/components/ZoomableImage";
import { PageBlockRenderer } from "~/components/PageBlockRenderer";
import { formatDateMDY } from "~/lib/formatDate";
import { findProject } from "~/lib/projects";

const linkClass = "font-bold text-gray-700 hover:text-gray-900 hover:underline";

export default function ProjectDetail() {
	const params = useParams();
	const project = createMemo(() => findProject(params.slug ?? ""));

	return (
		<Show when={project()} fallback={<NotFoundContent title="Project Not Found" />}>
			{(project) => (
				<div>
					<PageMeta title={project().name} description={project().description} />

					<div class="py-5">
						<PageTitle title={project().name} isCentered />
					</div>

					<div class="flex flex-col gap-6 max-w-5xl mx-auto px-8 pb-12">
						<p>
							<a href="/projects" class="text-white px-4 py-2 rounded-lg bg-button hover:bg-button-hover">
								&larr; Back to Projects
							</a>
						</p>

						<ZoomableImage
							src={project().thumbnail}
							alt={`${project().name} screenshot`}
							buttonClass="w-full"
							class="w-full max-h-96 rounded-xl object-cover object-top"
						/>

						<div class="text-sm text-gray-600">
							Created {formatDateMDY(project().datePublished)}
						</div>

						<p class="text-gray-700">{project().description}</p>

						<ul class="flex flex-wrap gap-1.5" aria-label="Tech stack">
							<For each={project().stack}>
								{(tech) => (
									<li class="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
										{tech}
									</li>
								)}
							</For>
						</ul>

						<div class="flex gap-4 text-sm">
							<Show when={project().repoUrl}>
								<a
									href={project().repoUrl}
									target="_blank"
									rel="noopener noreferrer"
									title={`View ${project().name} source on GitHub`}
									aria-label={`View ${project().name} source code on GitHub, opens in a new tab`}
									class={linkClass}
								>
									Source
								</a>
							</Show>

							<Show when={project().websiteUrl}>
								<a
									href={project().websiteUrl}
									target="_blank"
									rel="noopener noreferrer"
									title={`Visit live site for ${project().name}`}
									aria-label={`Visit live site for ${project().name}, opens in a new tab`}
									class={linkClass}
								>
									Live Site
								</a>
							</Show>
						</div>

						<Show when={project().pageContent?.length}>
							<div class="flex flex-col">
								<For each={project().pageContent}>
									{(block, i) => <PageBlockRenderer block={block} index={i()} />}
								</For>
							</div>
						</Show>
					</div>
				</div>
			)}
		</Show>
	);
}
