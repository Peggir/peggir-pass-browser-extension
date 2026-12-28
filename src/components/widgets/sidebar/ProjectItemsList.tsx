import {SecretItem} from "@data/items";
import {Project} from "@data/project";
import ProjectItemsListItem from "@components/widgets/sidebar/ProjectItemsListItem";

type Props = {
    project: Project,
};

const ProjectItemsList = ({project}: Props) => {
    return (
        <ol className={"flex w-full flex-col gap-0.5 mt-1"}>
            {project.items.map((item: SecretItem) =>
                <ProjectItemsListItem
                    key={item.id}
                    project={project}
                    item={item}
                />
            )}
        </ol>
    );
};

export default ProjectItemsList;