import type {Project} from "@data/project";
import type {DetectionRule} from "@data/detectionRule";

export type PageInfo = {
    title: string;
    url: string;
};

const containsText = (text: string, search: string): boolean =>
    text.toLowerCase().includes(search.trim().toLowerCase());

const matchesRegex = (text: string, pattern: string): boolean => {
    try {
        return new RegExp(pattern, "i").test(text);
    } catch {
        return false;
    }
};

const matchesRule = ({mode, value}: DetectionRule, page: PageInfo): boolean => {
    if (value.trim() === "") {
        return false;
    }

    switch (mode) {
        case "title-contains":
            return containsText(page.title, value);
        case "title-regex":
            return matchesRegex(page.title, value);
        case "url-contains":
            return containsText(page.url, value);
    }
};

export const matchesProject = (project: Project, page: PageInfo): boolean =>
    project.detections.some((rule) => matchesRule(rule, page));