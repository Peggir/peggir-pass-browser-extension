import type {SecretItem} from "@data/items";
import type {Project} from "@data/project";

/**
 * Adds the item to the project, or replaces it if it already exists. An item
 * that was in another project is moved.
 */
const upsertItem = (projects: Project[], projectId: string, item: SecretItem): Project[] =>
    projects.map((project) => {
        const isInProject = project.items.some(({id}) => id === item.id);

        if (project.id !== projectId) {
            return isInProject
                ? {...project, items: project.items.filter(({id}) => id !== item.id)}
                : project;
        }

        return {
            ...project,
            items: isInProject
                ? project.items.map((existing) => existing.id === item.id ? item : existing)
                : [...project.items, item],
        };
    });

export default upsertItem;