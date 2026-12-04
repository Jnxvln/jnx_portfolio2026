import { createMemo, For, Show } from "solid-js";
import type { ProjectType } from "~/types/project";
import ProjectCard from "~/components/ProjectCard";

type ProjectListProps = {
	projects: ProjectType[];
	selectedTags: string[];
	sortOrder: "asc" | "desc";
	onTagClick: (tag: string) => void;
};

export default function ProjectList(props: ProjectListProps) {
	// Keep projects that have every selected tag (case-insensitive), sorted by date
	const visibleProjects = createMemo(() => {
		const tags = props.selectedTags.map((t) => t.toLowerCase());
		const filtered = props.projects.filter((project) =>
			tags.every((tag) => project.stack.some((s) => s.toLowerCase() === tag))
		);

		return filtered.sort((a, b) => {
			const diff = a.datePublished.localeCompare(b.datePublished);
			return props.sortOrder === "asc" ? diff : -diff;
		});
	});

	return (
		<Show
			when={visibleProjects().length > 0}
			fallback={<p class="text-gray-500">No projects match those tags.</p>}
		>
			<ul class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
				<For each={visibleProjects()}>
					{(project) => (
						<li class="flex">
							<ProjectCard project={project} onTagClick={props.onTagClick} />
						</li>
					)}
				</For>
			</ul>
		</Show>
	);
}
