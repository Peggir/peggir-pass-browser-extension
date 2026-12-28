import type {SecretItem} from "@data/items";
import type {Project} from "@data/project";

const compareByName = (a: {name: string}, b: {name: string}): number =>
    a.name.localeCompare(b.name, undefined, {numeric: true, sensitivity: "base"});

const matchesQuery = (item: SecretItem, query: string): boolean =>
    [item.name, item.username].some((value) => value.toLowerCase().includes(query));

/**
 * Sorts projects and their items by name, and keeps only the items whose name
 * or username matches the search query. Projects without matching items are
 * left out while searching. Never changes the given projects.
 */
const filterProjects = (projects: Project[], searchQuery: string): Project[] => {
    const query = searchQuery.trim().toLowerCase();

    return projects
        .map((project) => ({
            ...project,
            items: project.items
                .filter((item) => matchesQuery(item, query))
                .sort(compareByName),
        }))
        .filter((project) => query === "" || project.items.length > 0)
        .sort(compareByName);
};

export default filterProjects;