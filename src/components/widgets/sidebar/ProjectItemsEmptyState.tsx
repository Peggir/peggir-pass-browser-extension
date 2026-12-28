import {FormattedMessage} from "react-intl";
import type {Project} from "@data/project";
import {useEditor} from "@lib/useEditor";
import {Button} from "@ui/button";
import {PlusIcon} from "lucide-react";

type Props = {
    project: Project,
};

const ProjectItemsEmptyState = ({project}: Props) => {
    const {showEditItem} = useEditor();

    return (
        <Button
            variant={"ghost"}
            size={"sm"}
            onClick={() => showEditItem(null, project.id)}
        >
            <PlusIcon data-icon="inline-start"/>
            <FormattedMessage id={"new-item"}/>
        </Button>
    );
};

export default ProjectItemsEmptyState;