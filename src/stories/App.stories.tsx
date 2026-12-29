import {defaultData, storageKey} from "@lib/useAppData";
import sampleAppData from "./data/sampleAppData";
import preview from "../../.storybook/preview";
import App from "@/App";

const meta = preview.meta({
    title: "Popup",
    component: App,
});

export const Default = meta.story({
    beforeEach: async () => {
        await chrome.storage.local.set({[storageKey]: sampleAppData});
    },
});

export const Empty = meta.story({
    beforeEach: async () => {
        await chrome.storage.local.set({[storageKey]: defaultData});
    },
});
