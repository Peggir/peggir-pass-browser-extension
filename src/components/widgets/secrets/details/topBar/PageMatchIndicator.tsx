import {FormattedMessage} from "react-intl";
import {twJoin} from "tailwind-merge";
import type {Project} from "@data/project";
import {matchesProject} from "@lib/detection";
import useCurrentPage from "@lib/useCurrentPage";
import {Tooltip, TooltipContent, TooltipTrigger} from "@ui/tooltip";

type Props = {
    project: Project,
};

const PageMatchIndicator = ({project}: Props) => {
    const page = useCurrentPage();

    if (!page) {
        return null;
    }

    const isMatch = matchesProject(project, page);

    return (
        <Tooltip>
            <TooltipTrigger
                render={
                    <span
                        className={"flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground"}
                        tabIndex={0}
                    />
                }
            >
                <span
                    className={twJoin(
                        "size-1.5 rounded-full",
                        isMatch ? "bg-emerald-500" : "bg-muted-foreground/40",
                    )}
                />
                <FormattedMessage id={isMatch ? "page-match" : "page-no-match"}/>
            </TooltipTrigger>

            <TooltipContent side={"left"}>
                <FormattedMessage id={isMatch ? "page-match.description" : "page-no-match.description"}/>
            </TooltipContent>
        </Tooltip>
    );
};

export default PageMatchIndicator;