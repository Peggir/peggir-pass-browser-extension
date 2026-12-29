import type {DetectionRule} from "@data/detectionRule";
import type {SecretItem} from "@data/items";
import type {Project} from "@data/project";

export type MergeResult = {
    projects: Project[],
    hasChanges: boolean,
    newProjects: number,
    newItems: number,
    newRules: number,
    skippedItems: number,
};

const normalize = (name: string): string => name.trim().toLowerCase();

const isSameItem = (a: SecretItem, b: SecretItem): boolean =>
    a.type === b.type
    && a.name === b.name
    && a.username === b.username
    && a.password === b.password
    && a.note === b.note;

const isSameRule = (a: DetectionRule, b: DetectionRule): boolean =>
    a.mode === b.mode && a.value === b.value;

/**
 * Adds imported projects to the current ones. This only adds data: it never
 * changes or removes an existing item, rule, name or icon.
 *
 * - A project with the same id or name is merged into the existing project.
 * - An item that is exactly the same is skipped. An item that differs, for
 *   example in its password, is added next to the existing one.
 */
const mergeProjects = (current: Project[], incoming: Project[]): MergeResult => {
    const currentItems = current.flatMap((project) => project.items);
    const usedIds = new Set([...current, ...currentItems].map(({id}) => id));

    const toUniqueId = (id: string): string => {
        const uniqueId = usedIds.has(id) ? crypto.randomUUID() : id;
        usedIds.add(uniqueId);

        return uniqueId;
    };

    return incoming.reduce<MergeResult>((result, imported) => {
        const existing = current.find(({id}) => id === imported.id)
            ?? current.find(({name}) => normalize(name) === normalize(imported.name));
        const items = imported.items.filter((item) =>
            !existing?.items.some((existingItem) => isSameItem(existingItem, item))
            && !currentItems.some((other) => other.id === item.id && isSameItem(other, item)));
        const rules = imported.detections.filter((rule) =>
            !existing?.detections.some((existingRule) => isSameRule(existingRule, rule)));
        const isNewIcon = !!existing && !existing.iconSvg && !!imported.iconSvg;

        const addTo = (project: Project): Project => ({
            ...project,
            iconSvg: project.iconSvg || imported.iconSvg,
            detections: [
                ...project.detections,
                ...rules.map((rule) => ({...rule, id: crypto.randomUUID()})),
            ],
            items: [
                ...project.items,
                ...items.map((item) => ({...item, id: toUniqueId(item.id)})),
            ],
        });

        return {
            projects: existing
                ? result.projects.map((project) => project.id === existing.id ? addTo(project) : project)
                : [
                    ...result.projects,
                    addTo({...imported, id: toUniqueId(imported.id), detections: [], items: []}),
                ],
            hasChanges: result.hasChanges || !existing || isNewIcon || items.length > 0 || rules.length > 0,
            newProjects: result.newProjects + (existing ? 0 : 1),
            newItems: result.newItems + items.length,
            newRules: result.newRules + rules.length,
            skippedItems: result.skippedItems + imported.items.length - items.length,
        };
    }, {
        projects: current,
        hasChanges: false,
        newProjects: 0,
        newItems: 0,
        newRules: 0,
        skippedItems: 0,
    });
};

export default mergeProjects;