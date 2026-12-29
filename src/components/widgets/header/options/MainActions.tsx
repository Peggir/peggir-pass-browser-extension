import {ButtonGroup} from "@ui/button-group";
import {Button} from "@ui/button";
import {ChevronDownIcon, FolderPlusIcon, Plus} from "lucide-react";
import {FormattedMessage} from "react-intl";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuTrigger
} from "@ui/dropdown-menu";
import {useEditor} from "@lib/useEditor";


const MainActions = () => {
    const {showEditItem, showEditProject} = useEditor();

    return (
        <ButtonGroup>
            <Button
                variant="default"
                onClick={() => showEditItem(null)}
            >
                <Plus size={17}/>
                <FormattedMessage id={"new-item"}/>
            </Button>
            <DropdownMenu>
                <DropdownMenuTrigger
                    render={
                        <Button
                            variant="default"
                            className="pl-2!"
                        >
                            <ChevronDownIcon/>
                        </Button>
                    }
                />
                <DropdownMenuContent
                    align="end"
                    className="w-44"
                >
                    <DropdownMenuGroup>
                        <DropdownMenuItem
                            onClick={() => showEditProject(null)}
                        >
                            <FolderPlusIcon/>
                            <FormattedMessage id={"new-project"}/>
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>
        </ButtonGroup>
    );
};

export default MainActions;