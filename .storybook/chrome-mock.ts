let keyPrefix = "chrome-mock:";

/**
 * Gives every story its own storage, so stories never share data.
 */
export const setStorageScope = (storyId: string): void => {
    keyPrefix = `chrome-mock:${storyId}:`;
};

const onChanged = {
    addListener: () => undefined,
    removeListener: () => undefined,
};

/**
 * Minimal replacement for `chrome.storage.local`, which does not exist outside
 * the extension. Uses `localStorage`, so data survives a page reload.
 */
const local = {
    get: async (key: string): Promise<Record<string, unknown>> => {
        const value = localStorage.getItem(keyPrefix + key);

        return value === null
            ? {}
            : {[key]: JSON.parse(value) as unknown};
    },
    set: async (items: Record<string, unknown>): Promise<void> => {
        Object.entries(items).forEach(([key, value]) => {
            localStorage.setItem(keyPrefix + key, JSON.stringify(value));
        });
    },
};

/**
 * There is no popup in Storybook, so only show in the console what would open.
 */
const runtime = {
    sendMessage: async (message: unknown) => console.info("Message to background.ts:", message),
};

/**
 * Pretends that the active tab is a local site that matches the Webshop
 * project, and that autofill always finds a login form.
 */
const tabs = {
    query: async () => [
        {id: 1, title: "Webshop - Log in", url: "http://localhost:3000/login"},
    ],
    sendMessage: async () => ({filled: true}),
};

/**
 * Chrome defines `window.chrome` itself, so extend it instead of replacing it.
 */
Object.defineProperty(globalThis, "chrome", {
    configurable: true,
    value: {
        ...globalThis.chrome,
        storage: {
            local,
            onChanged,
        },
        tabs,
        runtime,
    },
});
