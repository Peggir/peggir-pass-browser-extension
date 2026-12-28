import {SettingsIcon} from "lucide-react";
import {Project} from "@data/project";
import {useEditor} from "@lib/useEditor";
import ProjectItemsEmptyState from "@components/widgets/sidebar/ProjectItemsEmptyState";
import ProjectItemsList from "@components/widgets/sidebar/ProjectItemsList";


type Props = {
    project: Project,
};

const ProjectListItem = ({project}: Props) => {
    const {showEditProject} = useEditor();
    return (
        <li className={"flex w-full flex-col items-start justify-start"}>
            <button
                className={"px-2 group flex w-full min-w-0 items-center gap-1 text-left text-xs text-muted-foreground"}
                onClick={() => showEditProject(project.id)}
            >
                <span className={"min-w-0 truncate"}>
                    {project.name}
                </span>

                <SettingsIcon
                    className={"transition-opacity opacity-0 group-hover:opacity-100"}
                    size={12}
                />
            </button>

            {
                project.items.length === 0
                    ? <ProjectItemsEmptyState/>
                    : <ProjectItemsList project={project}/>
            }
        </li>
    );
};

export default ProjectListItem;