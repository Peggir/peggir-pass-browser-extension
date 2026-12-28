import {ReactNode} from "react";
import {twJoin} from "tailwind-merge";

type Props = {
    className?: string,
    children: ReactNode,
};

const PopupCard = ({children, className}: Props) => {
    return (
        <main
            className={twJoin(
                "w-full h-full text-sm",
                className,
            )}
        >
            {children}
        </main>
    );
};

export default PopupCard;