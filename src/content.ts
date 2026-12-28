import {readProjects} from "@lib/storage";
import {matchesProject, type PageInfo} from "@lib/detection";
import type {Project} from "@data/project";
import type {SecretItem} from "@data/items";
import fillLogin, {type FillLoginMessage, type FillLoginResponse} from "@lib/fillLogin";

const chooserId = "peggir-pass-chooser";

type Choice = {
    project: string,
    item: SecretItem,
};

const isLoginField = (element: Element): element is HTMLInputElement =>
    element instanceof HTMLInputElement &&
    (element.type === "password" || element.autocomplete === "username" || element.type === "email");

const toChoices = (p: Project) => p.items.map((item: SecretItem): Choice => ({project: p.name, item}));

const openChooser = async (anchor: HTMLInputElement): Promise<void> => {
    document.getElementById(chooserId)?.remove();

    const projects: Project[] = await readProjects();
    const page: PageInfo = {title: document.title, url: location.href};
    const matchingProjects: Project[] = projects
        .filter((project: Project): boolean => matchesProject(project, page));
    const suggestions: Choice[] = matchingProjects.flatMap((match: Project): Choice[] => toChoices(match));

    if (!suggestions.length)
        return;

    const host: HTMLDivElement = document.createElement("div");
    host.id = chooserId;
    host.style.position = "fixed";
    host.style.zIndex = "2147483647";

    const rect: DOMRect = anchor.getBoundingClientRect();
    host.style.top = `${Math.min(rect.bottom + 5, innerHeight - 80)}px`;
    host.style.left = `${Math.max(4, rect.left)}px`;

    const list: HTMLDivElement = document.createElement("div");
    list.style.background = "#fff";
    list.style.color = "#111";
    list.style.border = "1px solid #bbb";
    list.style.borderRadius = "8px";
    list.style.boxShadow = "0 6px 24px #0003";
    list.style.padding = "6px";
    list.style.maxHeight = "250px";
    list.style.overflow = "auto";
    list.style.font = "13px system-ui";

    for (const choice of suggestions) {
        const button: HTMLButtonElement = document.createElement("button");
        button.type = "button";
        button.textContent = `${choice.project} · ${choice.item.username}`;
        button.style.display = "block";
        button.style.padding = "9px";
        button.style.cursor = "pointer";
        button.style.background = "transparent";
        button.style.border = "0";
        button.style.textAlign = "left";
        button.style.width = "100%";
        button.addEventListener("click", () => {
            fillLogin(choice.item);
            host.remove();
        });

        list.append(button);
    }

    const shadow = host.attachShadow({mode: "closed"});
    shadow.append(list);

    document.documentElement.append(host);
};

document.addEventListener("focusin", (event) => {
    if (event.target instanceof Element && isLoginField(event.target)) {
        void openChooser(event.target);
    }
});

document.addEventListener("pointerdown", (event) => {
    const isChooser = event.target instanceof Element && event.target.id === chooserId;

    if (event.target instanceof Node && !(event.target instanceof HTMLInputElement) && !isChooser) {
        document.getElementById(chooserId)?.remove();
    }
});

chrome.runtime.onMessage.addListener((
    message: FillLoginMessage,
    _sender,
    sendResponse: (response: FillLoginResponse) => void,
) => {
    if (message.type === "fill-login") {
        sendResponse({filled: fillLogin(message)});
    }
});
