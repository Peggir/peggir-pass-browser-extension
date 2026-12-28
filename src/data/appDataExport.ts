import {Project, projectSchema} from "@data/project";
import {z} from "zod";

export type AppDataExport = {
    schemaVersion: 1;
    projects: Project[];
};

export const appDataExportSchema: z.ZodType<AppDataExport> = z.object({
    schemaVersion: z.literal(1),
    projects: z.array(projectSchema)
});

export const defaultAppData: AppDataExport = {
    schemaVersion: 1,
    projects: [],
};