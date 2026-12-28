import {Project} from "@data/project";
import {DetectionRule} from "@data/detectionRule";

export const matchesProject = (project: Project, pageTitle: string): boolean =>
    project.detections.some((rule: DetectionRule) => {
        if (!rule.value)
            return false;

        if (rule.mode === "contains")
            return pageTitle.toLowerCase().includes(rule.value.toLowerCase());

        try {
            return new RegExp(rule.value, "i").test(pageTitle);
        } catch {
            return false;
        }
    });
