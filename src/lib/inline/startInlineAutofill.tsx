import {createRoot, type Root} from "react-dom/client";
import type {Project} from "@data/project";
import {matchesProject} from "@lib/detection";
import fillLogin from "@lib/fillLogin";
import {findLoginFields} from "@lib/loginFields";
import measureField, {type MeasuredField} from "@lib/inline/measureField";
import {readProjects} from "@lib/storage";
import InlineAutofill from "@components/widgets/inline/InlineAutofill";
import styles from "@/content.css?inline";
import openItemInPopup from "@lib/openItemInPopup";

const isolatedEvents = ["pointerdown", "mousedown", "pointerup", "mouseup", "click", "keydown", "keyup", "focusin"];

type InlineUi = {
    host: HTMLElement;
    root: Root;
};

/**
 * The buttons and the list live in a closed shadow root. This way, the website
 * and the extension cannot change each other's styles.
 */
const createUi = (): InlineUi => {
    const host = document.createElement("peggir-pass");
    const shadow = host.attachShadow({mode: "closed"});
    const sheet = new CSSStyleSheet();
    const container = document.createElement("div");

    sheet.replaceSync(styles);
    shadow.adoptedStyleSheets = [sheet];
    shadow.append(container);

    /**
     * Otherwise a click in the list could, for example, close a login modal of
     * the website, because it looks like a click outside that modal.
     */
    isolatedEvents.forEach((type) => host.addEventListener(type, (event) => event.stopPropagation()));
    document.documentElement.append(host);

    return {host, root: createRoot(container)};
};

/**
 * Shows a button in the login fields of the current page, if the page matches
 * a project. Returns a function that removes everything again.
 */
const startInlineAutofill = (): (() => void) => {
    const listeners = new AbortController();
    let projects: Project[] = [];
    let ui: InlineUi | null = null;
    let frame: number | null = null;

    const update = (): void => {
        frame = null;

        const page = {title: document.title, url: location.href};
        const matches = projects.filter((project) => project.items.length > 0 && matchesProject(project, page));
        const {usernameInput, passwordInput} = matches.length > 0 ? findLoginFields() : {};
        const inputs = [usernameInput, passwordInput].filter((input) => input !== undefined);

        if (inputs.length > 0) {
            ui ??= createUi();
        }

        if (!ui) {
            return;
        }

        const {host, root} = ui;
        root.render(
            <InlineAutofill
                projects={matches}
                fields={
                    inputs
                        .map((input) => measureField(input, host))
                        .filter((field): field is MeasuredField => field !== null)
                }
                onFill={fillLogin}
                onOpenDetails={(item) => void openItemInPopup(item.id)}
            />
        );
    };

    /**
     * Updates at most once per frame, however much changes on the page.
     */
    const scheduleUpdate = (): void => {
        if (projects.length > 0 || ui) {
            frame ??= requestAnimationFrame(update);
        }
    };

    const loadProjects = async (): Promise<void> => {
        projects = await readProjects();

        if (!listeners.signal.aborted) {
            scheduleUpdate();
        }
    };

    const onStorageChanged = (): void => void loadProjects();
    const mutationObserver = new MutationObserver(scheduleUpdate);
    const resizeObserver = new ResizeObserver(scheduleUpdate);

    mutationObserver.observe(document.documentElement, {
        attributes: true,
        characterData: true,
        childList: true,
        subtree: true,
    });
    resizeObserver.observe(document.documentElement);
    resizeObserver.observe(document.body);
    ["scroll", "resize", "transitionend", "animationend"].forEach((type) =>
        window.addEventListener(type, scheduleUpdate, {capture: true, passive: true, signal: listeners.signal}));
    chrome.storage.onChanged.addListener(onStorageChanged);
    void loadProjects();

    return () => {
        listeners.abort();
        mutationObserver.disconnect();
        resizeObserver.disconnect();
        chrome.storage.onChanged.removeListener(onStorageChanged);

        if (frame !== null) {
            cancelAnimationFrame(frame);
        }

        ui?.root.unmount();
        ui?.host.remove();
    };
};

export default startInlineAutofill;