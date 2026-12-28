import type {AppData} from "@lib/useAppData";

const storageKey = "peggir-pass-app-data";

export const readProjects = async (): Promise<AppData["projects"]> => {
    const result = await chrome.storage.local.get(storageKey);

    return (result[storageKey] as AppData | undefined)?.projects ?? [];
};