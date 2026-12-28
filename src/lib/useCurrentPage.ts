import {useQuery} from "@tanstack/react-query";
import type {PageInfo} from "@lib/detection";

export type CurrentPage = PageInfo & {
    tabId: number;
};

const readCurrentPage = async (): Promise<CurrentPage | null> => {
    const [tab] = await chrome.tabs.query({active: true, currentWindow: true});

    if (tab?.id === undefined || !tab.url || !/^https?:/.test(tab.url)) {
        return null;
    }

    return {
        tabId: tab.id,
        title: tab.title ?? "",
        url: tab.url,
    };
};

/**
 * The page in the active tab, or null if it is not a regular website, such as
 * a new tab or a settings page of Chrome.
 */
const useCurrentPage = (): CurrentPage | null => {
    const {data} = useQuery({
        queryKey: ["current-page"],
        queryFn: readCurrentPage,
    });

    return data ?? null;
};

export default useCurrentPage;