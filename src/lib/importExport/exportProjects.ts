import type {AppDataExport} from "@data/appDataExport";
import type {Project} from "@data/project";

const exportProjects = (projects: Project[]): void => {
    const data: AppDataExport = {schemaVersion: 1, projects};
    const blob = new Blob([JSON.stringify(data, null, 2)], {type: "application/json"});
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "peggir-pass-export.json";
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
};

export default exportProjects;