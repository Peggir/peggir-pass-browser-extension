import type {DetectionMode} from "@data/detectionRule";
import type {PageInfo} from "@lib/detection";

const escapeRegex = (text: string): string => text.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&");

const getRuleSuggestion = (mode: DetectionMode, page: PageInfo): string => {
    const title = page.title.trim();

    switch (mode) {
        case "title-contains":
            return title;
        case "title-regex":
            return title && `^${escapeRegex(title)}$`;
        case "url-contains":
            return new URL(page.url).origin;
    }
};

export default getRuleSuggestion;