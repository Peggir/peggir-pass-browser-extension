import AppLogo from "@components/widgets/logo/AppLogo";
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
            className={"fixed cursor-pointer rounded-full outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring"}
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
            <AppLogo className={"size-full"}/>
        </button>
    );
};

export default InlineButton;