import {ChevronDownIcon, PlusIcon, SettingsIcon, Trash2Icon} from "lucide-react";
import {FormattedMessage} from "react-intl";
import type {Project} from "@data/project";
import {useEditor} from "@lib/useEditor";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@ui/dropdown-menu";

type Props = {
    project: Project,
};

const ProjectMenu = ({project}: Props) => {
    const {showDeleteProject, showEditItem, showEditProject} = useEditor();

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                className={"group flex max-w-full min-w-0 items-center gap-1 rounded-sm px-2 text-left text-xs text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 data-popup-open:text-foreground"}
            >
                <span className={"min-w-0 truncate"}>
                    {project.name}
                </span>

                <ChevronDownIcon
                    className={"shrink-0 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 group-data-popup-open:opacity-100"}
                    size={12}
                />
            </DropdownMenuTrigger>

            <DropdownMenuContent className={"w-40"}>
                <DropdownMenuItem
                    onClick={() => showEditItem(null, project.id)}
                >
                    <PlusIcon/>
                    <FormattedMessage id={"new-item"}/>
                </DropdownMenuItem>

                <DropdownMenuItem
                    onClick={() => showEditProject(project.id)}
                >
                    <SettingsIcon/>
                    <FormattedMessage id={"project-settings"}/>
                </DropdownMenuItem>

                <DropdownMenuSeparator/>

                <DropdownMenuItem
                    variant={"destructive"}
                    onClick={() => showDeleteProject(project.id)}
                >
                    <Trash2Icon/>
                    <FormattedMessage id={"delete-project"}/>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default ProjectMenu;