import {type KeyboardEvent, useEffect, useRef} from "react";
import messages from "@/locales/en";
import type {SecretItem} from "@data/items";
import type {Project} from "@data/project";
import InlineMenuProject from "@components/widgets/inline/InlineMenuProject";

const maxHeight = 280;
const minWidth = 240;
const maxWidth = 360;
const margin = 4;

type Props = {
    projects: Project[],
    fieldRect: DOMRect,
    onSelect: (item: SecretItem) => void,
    onOpenDetails: (item: SecretItem) => void,
    onClose: () => void,
};


const InlineMenu = ({projects, fieldRect, onSelect, onOpenDetails, onClose}: Props) => {
    const menuRef = useRef<HTMLDivElement>(null);
    const width = Math.min(maxWidth, Math.max(minWidth, fieldRect.width));
    const spaceBelow = window.innerHeight - fieldRect.bottom - margin * 2;
    const spaceAbove = fieldRect.top - margin * 2;
    const isAbove = spaceBelow < 160 && spaceAbove > spaceBelow;
    const getItems = () => [...menuRef.current?.querySelectorAll<HTMLElement>("[role=menuitem]:not([data-details])") ?? []];

    useEffect(() => {
        getItems()[0]?.focus({preventScroll: true});
    }, []);

    const handleKeyDown = (event: KeyboardEvent) => {
        const items = getItems();
        const current = items.findIndex((item) => item.parentElement?.matches(":focus-within"));
        const targets: Record<string, number> = {
            ArrowDown: (current + 1) % items.length,
            ArrowUp: (Math.max(current, 0) - 1 + items.length) % items.length,
            Home: 0,
            End: items.length - 1,
        };
        const target = targets[event.key];
        const details = items[current]?.nextElementSibling;

        if (target !== undefined) {
            event.preventDefault();
            items[target]?.focus();
        } else if (event.key === "ArrowRight" && details instanceof HTMLElement) {
            event.preventDefault();
            details.focus();
        } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            items[current]?.focus();
        } else if (event.key === "Escape" || event.key === "Tab") {
            event.preventDefault();
            onClose();
        }
    };

    return (
        <div
            ref={menuRef}
            role={"menu"}
            aria-label={messages["inline.logins"]}
            className={"fixed flex flex-col gap-2 overflow-y-auto overscroll-contain [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin] rounded-xl border bg-popover p-1.5 shadow-lg"}
            style={{
                width,
                left: Math.max(margin, Math.min(fieldRect.left, window.innerWidth - width - margin)),
                maxHeight: Math.min(maxHeight, isAbove ? spaceAbove : spaceBelow),
                ...(isAbove
                    ? {bottom: window.innerHeight - fieldRect.top + margin}
                    : {top: fieldRect.bottom + margin}),
            }}
            onKeyDown={handleKeyDown}
        >
            {projects.map((project) =>
                <InlineMenuProject
                    key={project.id}
                    project={project}
                    onSelect={onSelect}
                    onOpenDetails={onOpenDetails}
                />
            )}
        </div>
    );
};

export default InlineMenu;