import {ChevronDownIcon, FilterIcon} from "lucide-react";
import {useMemo} from "react";
import {FormattedMessage, useIntl} from "react-intl";
import filterProjects from "@lib/filterProjects";
import {useAppData} from "@lib/useAppData";
import {Button} from "@ui/button";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@ui/dropdown-menu";
import {ScrollArea} from "@ui/scroll-area";

const ProjectFilter = () => {
    const intl = useIntl();
    const {projectsAll, projectsSortedFiltered, hiddenProjectIds, setHiddenProjectIds} = useAppData();
    const options = useMemo(() => filterProjects(projectsAll, ""), [projectsAll]);
    const isAllVisible = options.every(({id}) => !hiddenProjectIds.includes(id));
    const itemCount = projectsSortedFiltered.reduce((total, {items}) => total + items.length, 0);

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                render={
                    <Button
                        variant={isAllVisible ? "ghost" : "secondary"}
                        className={"w-full justify-start px-2 font-normal text-muted-foreground"}
                        title={intl.formatMessage({id: "filter-projects"})}
                    >
                        <FilterIcon
                            className={isAllVisible ? undefined : "fill-current text-foreground"}
                        />
                        <span className={"min-w-0 flex-1 truncate text-left"}>
                            <FormattedMessage
                                id={"summary.count"}
                                values={{itemCount, projectCount: projectsSortedFiltered.length}}
                            />
                        </span>
                        <ChevronDownIcon/>
                    </Button>
                }
            />

            <DropdownMenuContent
                className={"flex max-h-[min(var(--available-height),24rem)] min-w-56 flex-col overflow-hidden"}
            >
                <DropdownMenuCheckboxItem
                    checked={isAllVisible}
                    onCheckedChange={(isChecked) => setHiddenProjectIds(isChecked ? [] : options.map(({id}) => id))}
                >
                    <FormattedMessage id={"all-projects"}/>
                </DropdownMenuCheckboxItem>

                <DropdownMenuSeparator/>

                <ScrollArea className={"-mr-1 flex min-h-0 flex-col pr-1"}>
                    {options.map(({id, name}) =>
                        <DropdownMenuCheckboxItem
                            key={id}
                            checked={!hiddenProjectIds.includes(id)}
                            onCheckedChange={(isChecked) => setHiddenProjectIds(
                                isChecked
                                    ? hiddenProjectIds.filter((hiddenId) => hiddenId !== id)
                                    : [...hiddenProjectIds, id],
                            )}
                        >
                            <span className={"min-w-0 truncate"}>
                                {name}
                            </span>
                        </DropdownMenuCheckboxItem>
                    )}
                </ScrollArea>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default ProjectFilter;