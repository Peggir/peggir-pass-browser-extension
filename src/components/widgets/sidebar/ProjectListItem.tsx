import {Project} from "@data/project";
import ProjectItemsEmptyState from "@components/widgets/sidebar/ProjectItemsEmptyState";
import ProjectItemsList from "@components/widgets/sidebar/ProjectItemsList";
import ProjectMenu from "@components/widgets/sidebar/ProjectMenu";

type Props = {
    project: Project,
};

const ProjectListItem = ({project}: Props) => {
    return (
        <li className={"flex w-full flex-col items-start justify-start"}>
            <ProjectMenu project={project}/>

            {
                project.items.length === 0
                    ? <ProjectItemsEmptyState project={project}/>
                    : <ProjectItemsList project={project}/>
            }
        </li>
    );
};

export default ProjectListItem;