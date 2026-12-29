import type {ReactNode} from "react";

type Props = {
    href: string,
    children: ReactNode,
};

const TextLink = ({href, children}: Props) => {
    return (
        <a
            href={href}
            target={"_blank"}
            rel={"noreferrer"}
            className={"rounded-sm text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/50"}
        >
            {children}
        </a>
    );
};

export default TextLink;