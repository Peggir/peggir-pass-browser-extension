import {AppDataExport, appDataExportSchema} from "@data/appDataExport";
import {Project} from "@data/project";

export const parseImport = (content: string): AppDataExport =>
    appDataExportSchema.parse(JSON.parse(content));

export const mergeData = (current: AppDataExport, incoming: AppDataExport): AppDataExport => {
    const projectIds: string[] = current.projects.map((project: Project): string => project.id);
    const uniqueProjectIds: Set<string> = new Set(projectIds);

    return {
        schemaVersion: 1,
        projects: [
            ...current.projects,
            ...incoming.projects.map((project: Project): Project => ({
                ...project,
                id: uniqueProjectIds.has(project.id)
                    ? crypto.randomUUID()
                    : project.id,
            }))]
    };
};

export const exportData = (data: AppDataExport): void => {
    const blob = new Blob(
        [JSON.stringify(data, null, 2)],
        {type: "application/json"},
    );
    const url: string = URL.createObjectURL(blob);
    const anchor: HTMLAnchorElement = document.createElement("a");
    anchor.href = url;
    anchor.download = "peggir-pass-export.json";
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
};
