import type {ReactNode} from "react";
import {ExternalLinkIcon} from "lucide-react";
import {FormattedMessage} from "react-intl";

type Props = {
    icon: ReactNode,
    labelId: string,
    href: string | null,
};

const rowClassName = "flex w-full items-center gap-3 px-3 py-2 text-sm [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground";

const AboutLink = ({icon, labelId, href}: Props) => {
    if (href === null) {
        return (
            <li className={`${rowClassName} text-muted-foreground`}>
                {icon}
                <span className={"flex-1"}>
                    <FormattedMessage id={labelId}/>
                </span>
                <span className={"text-xs"}>
                    <FormattedMessage id={"coming-soon"}/>
                </span>
            </li>
        );
    }

    return (
        <li>
            <a
                href={href}
                target={"_blank"}
                rel={"noreferrer"}
                className={`${rowClassName} transition-colors outline-none hover:bg-muted/50 focus-visible:bg-muted`}
            >
                {icon}
                <span className={"flex-1"}>
                    <FormattedMessage id={labelId}/>
                </span>
                <ExternalLinkIcon/>
            </a>
        </li>
    );
};

export default AboutLink;