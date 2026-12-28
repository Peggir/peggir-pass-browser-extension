import type {Project} from "@data/project";
import {Button} from "@ui/button";
import {SettingsIcon} from "lucide-react";
import {useEditor} from "@lib/useEditor";

type Props = {
    project: Project,
};

const ProjectButton = ({project}: Props) => {
    const {showEditProject} = useEditor();

    return (
        <Button
            variant={"link"}
            size={"sm"}
            className={"group -ml-2 min-w-0 shrink text-muted-foreground"}
            title={project.name}
            onClick={() => showEditProject(project.id)}
        >
            <span className={"truncate"}>
                {project.name}
            </span>

            <SettingsIcon className={"transition-opacity opacity-0 group-hover:opacity-100"}/>
        </Button>
    );
};

export default ProjectButton;