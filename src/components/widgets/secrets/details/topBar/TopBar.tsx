import type {Project} from "@data/project";
import ProjectButton from "@components/widgets/secrets/details/topBar/ProjectButton";
import PageMatchIndicator from "@components/widgets/secrets/details/topBar/PageMatchIndicator";

type Props = {
    project: Project,
};

const TopBar = ({project}: Props) => {
    return (
        <div className={"flex w-full items-center justify-between gap-4"}>
            <ProjectButton project={project}/>
            <PageMatchIndicator project={project}/>
        </div>
    );
};

export default TopBar;