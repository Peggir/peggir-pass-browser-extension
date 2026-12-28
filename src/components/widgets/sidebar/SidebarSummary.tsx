import {Tooltip, TooltipContent, TooltipTrigger} from "@ui/tooltip";
import {Button} from "@ui/button";
import {FilterIcon} from "lucide-react";
import {useAppData} from "@lib/useAppData";
import {useMemo} from "react";
import {Project} from "@data/project";
import {FormattedMessage} from "react-intl";


type Summary = {
    projectCount: number,
    itemCount: number,
};

const SidebarSummary = () => {
    const {projectsSortedFiltered, searchQuery, setSearchQuery} = useAppData();
    const summary: Summary = useMemo(() => projectsSortedFiltered.reduce<Summary>(
        (total: Summary, project: Project): Summary => ({
            projectCount: total.projectCount + 1,
            itemCount: total.itemCount + project.items.length,
        }),
        {projectCount: 0, itemCount: 0},
    ), [projectsSortedFiltered]);

    return (
        <header
            className={"z-[2] sticky top-0 w-full border-b p-4 text-xs text-muted-foreground flex flex-row items-center justify-between"}
        >
            <span className={"inline-block py-1"}>
                <FormattedMessage
                    id={"summary.count"}
                    values={{
                        itemCount: summary.itemCount,
                        projectCount: summary.projectCount,
                    }}
                />
            </span>

            {
                searchQuery.trim().length > 0 &&
                <Tooltip>
                    <TooltipTrigger
                        render={
                            <Button
                                variant={"destructive"}
                                size={"icon-sm"}
                                className={"mr-2"}
                                onClick={() => setSearchQuery("")}
                            >
                                <FilterIcon/>
                            </Button>
                        }
                    />

                    <TooltipContent>
                        <p>
                            <FormattedMessage id={"remove-search-query"}/>
                        </p>
                    </TooltipContent>
                </Tooltip>
            }
        </header>
    );
};

export default SidebarSummary;