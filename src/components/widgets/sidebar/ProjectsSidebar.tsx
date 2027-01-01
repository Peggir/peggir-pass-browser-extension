import {ScrollArea} from "@ui/scroll-area";
import ProjectFilter from "@components/widgets/sidebar/ProjectFilter";
import ProjectsList from "@components/widgets/sidebar/ProjectsList";


const ProjectsSidebar = () => {
    return (
        <div className={"flex h-full min-h-0 w-full flex-col"}>
            <header className={"w-full border-b p-2"}>
                <ProjectFilter/>
            </header>

            <ScrollArea className={"min-h-0 w-full flex-1"}>
                <ProjectsList/>
            </ScrollArea>
        </div>
    );
};

export default ProjectsSidebar;