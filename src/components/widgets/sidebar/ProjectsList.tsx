import {Project} from "@data/project";
import {useAppData} from "@lib/useAppData";
import ProjectListItem from "@components/widgets/sidebar/ProjectListItem";
import ProjectsListEmptyState from "@components/widgets/sidebar/ProjectsListEmptyState";


const ProjectsList = () => {
    const {projectsAll, projectsSortedFiltered} = useAppData();

    if (projectsAll.length > 0 && projectsSortedFiltered.length === 0) {
        return <ProjectsListEmptyState/>;
    }

    return (
        <ol className={"px-2 py-4 flex flex-col w-full gap-4 text-sm"}>
            {projectsSortedFiltered.map((project: Project) =>
                <ProjectListItem
                    key={project.id}
                    project={project}
                />
            )}
        </ol>
    );
};

export default ProjectsList;