import {AppDataExport, defaultAppData} from "@data/appDataExport";

const dataKey = "peggir-pass-data";

export const readData = async (): Promise<AppDataExport> => {
    if (typeof chrome === "undefined" || !chrome.storage?.local) {
        const value = localStorage.getItem(dataKey);
        return value
            ? JSON.parse(value) as AppDataExport
            : defaultAppData;
    }

    const result = await chrome.storage.local.get(dataKey);
    return (result[dataKey] as AppDataExport | undefined) ?? defaultAppData;
};

export const writeData = async (data: AppDataExport): Promise<void> => {
    if (typeof chrome === "undefined" || !chrome.storage?.local) {
        localStorage.setItem(dataKey, JSON.stringify(data));
        return;
    }

    await chrome.storage.local.set({[dataKey]: data});
};