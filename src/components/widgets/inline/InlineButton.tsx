import {KeyRound} from "lucide-react";
import messages from "@/locales/en";
import type {MeasuredField} from "@lib/inline/measureField";

type Props = {
    position: MeasuredField["button"],
    isOpen: boolean,
    onClick: () => void,
};

const InlineButton = ({position: {left, top, size}, isOpen, onClick}: Props) => {
    return (
        <button
            type={"button"}
            className={"fixed flex cursor-pointer items-center justify-center rounded-md bg-brand text-brand-foreground outline-none hover:brightness-95 focus-visible:outline-2 focus-visible:outline-ring"}
            style={{
                left,
                top,
                width: size,
                height: size,
            }}
            title={messages["inline.show-logins"]}
            aria-label={messages["inline.show-logins"]}
            aria-haspopup={"menu"}
            aria-expanded={isOpen}
            onMouseDown={(event) => event.preventDefault()}
            onClick={onClick}
        >
            <KeyRound size={Math.round(size * 0.6)}/>
        </button>
    );
};

export default InlineButton;