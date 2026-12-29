import type {ReactNode} from "react";
import {FormattedMessage} from "react-intl";

type Props = {
    icon: ReactNode,
    titleId: string,
    descriptionId: string,
};

const AboutUsp = ({icon, titleId, descriptionId}: Props) => {
    return (
        <li className={"flex gap-3"}>
            <div
                className={"flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground [&_svg]:size-4"}
            >
                {icon}
            </div>

            <div className={"flex min-w-0 flex-col gap-0.5"}>
                <h3 className={"text-sm font-medium"}>
                    <FormattedMessage id={titleId}/>
                </h3>
                <p className={"text-xs/relaxed text-muted-foreground"}>
                    <FormattedMessage id={descriptionId}/>
                </p>
            </div>
        </li>
    );
};

export default AboutUsp;