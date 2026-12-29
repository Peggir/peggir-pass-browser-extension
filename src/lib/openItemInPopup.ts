export type OpenItemMessage = {
    type: "open-item";
    itemId: string;
};

/**
 * Asks `background.ts` to open the popup, because a script on a website is not
 * allowed to do that itself.
 */
const openItemInPopup = async (itemId: string): Promise<void> => {
    const message: OpenItemMessage = {type: "open-item", itemId};

    try {
        await chrome.runtime.sendMessage(message);
    } catch {
        console.warn("Peggir Pass was updated. Refresh this page to use it again.");
    }
};

export default openItemInPopup;