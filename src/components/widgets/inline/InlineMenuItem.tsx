import {useRef} from "react";
import {SettingsIcon} from "lucide-react";
import messages from "@/locales/en";
import type {SecretItem} from "@data/items";
import InlineAvatar from "@components/widgets/inline/InlineAvatar";

type Props = {
    item: SecretItem,
    iconSvg: string | null,
    onSelect: () => void,
    onOpenDetails: () => void,
};

const InlineMenuItem = ({item, iconSvg, onSelect, onOpenDetails}: Props) => {
    const itemRef = useRef<HTMLButtonElement>(null);

    return (
        <div
            className={"group flex items-center rounded-lg pr-2 focus-within:bg-muted"}
            onMouseEnter={() => itemRef.current?.focus({preventScroll: true})}
        >
            <button
                ref={itemRef}
                type={"button"}
                role={"menuitem"}
                tabIndex={-1}
                className={"flex min-w-0 flex-1 cursor-pointer items-center gap-2 p-2 text-left outline-none"}
                onClick={onSelect}
            >
                <InlineAvatar
                    iconSvg={iconSvg}
                    name={item.name}
                />

                <span className={"flex min-w-0 flex-1 flex-col"}>
                    <span className={"truncate text-sm"}>
                        {item.name}
                    </span>
                    <span className={"truncate text-xs text-muted-foreground"}>
                        {item.username}
                    </span>
                </span>
            </button>

            <button
                type={"button"}
                role={"menuitem"}
                data-details
                tabIndex={-1}
                className={"flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground opacity-0 outline-none group-focus-within:opacity-100 hover:bg-border hover:text-foreground focus:bg-border focus:text-foreground"}
                title={messages["inline.open-details"]}
                aria-label={messages["inline.open-details"]}
                onClick={onOpenDetails}
            >
                <SettingsIcon size={16}/>
            </button>
        </div>
    );
};

export default InlineMenuItem;