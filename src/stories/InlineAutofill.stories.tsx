import startInlineAutofill from "@lib/inline/startInlineAutofill";
import {storageKey} from "@lib/useAppData";
import preview from "../../.storybook/preview";
import sampleAppData from "./data/sampleAppData";
import DemoLoginPage from "./demo/DemoLoginPage";

/**
 * Runs the same code as on a real website. The page title decides which
 * projects match.
 */
const openWebsite = (title: string) => async () => {
    const previousTitle = document.title;
    document.title = title;
    await chrome.storage.local.set({[storageKey]: sampleAppData});
    const stop = startInlineAutofill();

    return () => {
        stop();
        document.title = previousTitle;
    };
};

const meta = preview.meta({
    title: "Inline autofill",
    component: DemoLoginPage,
});

export const OneProject = meta.story({
    beforeEach: openWebsite("Webshop - Log in"),
});

export const MultipleProjects = meta.story({
    beforeEach: openWebsite("Webshop, Booking and Learning"),
});

export const WithRevealButton = meta.story({
    args: {
        withRevealButton: true,
    },
    beforeEach: openWebsite("Webshop - Log in"),
});

export const NoMatch = meta.story({
    beforeEach: openWebsite("Another website"),
});