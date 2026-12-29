import type {OpenItemMessage} from "@lib/openItemInPopup";

const defaultPopup = "index.html";

const openItem = async (itemId: string, tab: chrome.tabs.Tab): Promise<void> => {
    const itemPopup = `${defaultPopup}#/item/${encodeURIComponent(itemId)}`;
    await chrome.action.setPopup({tabId: tab.id, popup: itemPopup});

    try {
        await chrome.action.openPopup({windowId: tab.windowId});
    } catch {
        await chrome.tabs.create({url: chrome.runtime.getURL(itemPopup)});
    } finally {
        await chrome.action.setPopup({tabId: tab.id, popup: defaultPopup});
    }
};

chrome.runtime.onMessage.addListener((message: OpenItemMessage, sender) => {
    if (message.type === "open-item" && sender.tab) {
        void openItem(message.itemId, sender.tab);
    }
});
