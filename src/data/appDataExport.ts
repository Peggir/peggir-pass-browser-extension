import {type Project, projectSchema} from "@data/project";
import {z} from "zod";

/**
 * The contents of an export file. Increase the version when the format changes
 * in a way that older files can no longer be read.
 */
export type AppDataExport = {
    schemaVersion: 1;
    projects: Project[];
};

export const appDataExportSchema: z.ZodType<AppDataExport> = z.object({
    schemaVersion: z.literal(1),
    projects: z.array(projectSchema),
});
