import {ReactNode} from "react";
import {cn} from "cn";

type Props = {
    className?: string,
    children: ReactNode,
};

const PopupCard = ({children, className}: Props) => {
    return (
        <main
            className={cn(
                "w-full h-full text-sm",
                className,
            )}
        >
            {children}
        </main>
    );
};

export default PopupCard;