import {ScrollArea} from "@ui/scroll-area";
import SidebarSummary from "@components/widgets/sidebar/SidebarSummary";
import ProjectsList from "@components/widgets/sidebar/ProjectsList";


const ProjectsSidebar = () => {
    return (
        <div className={"flex h-full min-h-0 w-full flex-col"}>
            <SidebarSummary/>

            <ScrollArea className={"min-h-0 w-full flex-1"}>
                <ProjectsList/>
            </ScrollArea>
        </div>
    );
};

export default ProjectsSidebar;