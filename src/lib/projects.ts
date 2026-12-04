import projectsData from "~/data/Projects.json";
import type { ProjectType } from "~/types/project";

// JSON imports type dates as plain strings, so cast once here for the rest of the app.
export const PROJECTS = projectsData as ProjectType[];

export const findProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
