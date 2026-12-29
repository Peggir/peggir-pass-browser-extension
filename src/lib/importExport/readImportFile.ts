import {appDataExportSchema} from "@data/appDataExport";
import type {Project} from "@data/project";

/**
 * Throws an error if the file is not a valid export of Peggir Pass.
 */
const readImportFile = async (file: File): Promise<Project[]> =>
    appDataExportSchema.parse(JSON.parse(await file.text())).projects;

export default readImportFile;