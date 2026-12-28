import {Outlet} from "react-router";
import ManagerHeader from "@components/widgets/header/ManagerHeader";
import PopupCard from "@components/widgets/layout/PopupCard";
import {ResizableHandle, ResizablePanel, ResizablePanelGroup} from "@ui/resizable";
import {ScrollArea} from "@ui/scroll-area";
import ProjectsSidebar from "@components/widgets/sidebar/ProjectsSidebar";
import {useAppData} from "@lib/useAppData";

const ManagerLayout = () => {
    const {projectsAll} = useAppData();
    return (
        <PopupCard className={"flex flex-col"}>
            <ManagerHeader/>

            <ResizablePanelGroup
                orientation={"horizontal"}
                className={"h-full w-full"}
            >
                {projectsAll.length > 0 &&
                    <>
                        <ResizablePanel
                            minSize={"200px"}
                            defaultSize={"40%"}
                        >
                            <ProjectsSidebar/>
                        </ResizablePanel>
                        <ResizableHandle withHandle/>
                    </>
                }
                <ResizablePanel
                    minSize={"400px"}
                    defaultSize={"60%"}
                >
                    <ScrollArea className={"h-full w-full p-4"}>
                        <Outlet/>
                    </ScrollArea>
                </ResizablePanel>
            </ResizablePanelGroup>
        </PopupCard>
    );
};

export default ManagerLayout;