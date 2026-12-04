import { createSignal } from "solid-js";
import PageMeta from "~/components/PageMeta";
import PageTitle from "~/components/PageTitle";
import ProjectList from "~/components/ProjectList";
import SortDropdown from "~/components/SortDropdown";
import TagFilter from "~/components/TagFilter";
import { PROJECTS } from "~/lib/projects";

// Unique tags across every project's stack, alphabetized
const ALL_TAGS = Array.from(new Set(PROJECTS.flatMap((p) => p.stack))).sort((a, b) => a.localeCompare(b));

export default function Projects() {
	const [selectedTags, setSelectedTags] = createSignal<string[]>([]);
	const [sortOrder, setSortOrder] = createSignal<"asc" | "desc">("desc");

	const addTag = (tag: string) => {
		setSelectedTags((prev) =>
			prev.some((t) => t.toLowerCase() === tag.toLowerCase()) ? prev : [...prev, tag]
		);
	};

	const removeTag = (tag: string) => {
		setSelectedTags((prev) => prev.filter((t) => t.toLowerCase() !== tag.toLowerCase()));
	};

	return (
		<div class="max-w-5xl mx-auto pb-8">
			<PageMeta
				title="Projects"
				description="Websites, internal business tools, and electronics projects by Justin Cox, filterable by tech stack."
			/>
			<div class="py-5">
				<PageTitle title="Projects" isCentered />
			</div>

			{/* Filter bar sticks just below the navbar */}
			<div class="sticky top-12 z-40 bg-white px-8 py-5">
				<div class="flex items-end gap-3">
					<div class="flex-1">
						<TagFilter
							allTags={ALL_TAGS}
							selectedTags={selectedTags()}
							onAdd={addTag}
							onRemove={removeTag}
							onClear={() => setSelectedTags([])}
						/>
					</div>
					<SortDropdown value={sortOrder()} onChange={setSortOrder} />
				</div>
			</div>

			<div class="px-8">
				<ProjectList
					projects={PROJECTS}
					selectedTags={selectedTags()}
					sortOrder={sortOrder()}
					onTagClick={addTag}
				/>
			</div>
		</div>
	);
}
