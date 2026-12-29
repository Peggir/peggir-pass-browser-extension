import {
    ChevronDownIcon,
    CircleHelp,
    Download,
    EllipsisVertical,
    FolderPlusIcon,
    KeyRound,
    Moon,
    Plus,
    Search,
    Sun,
    Upload
} from "lucide-react";
import {InputGroup, InputGroupAddon, InputGroupInput} from "@ui/input-group";
import {Button} from "@ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@ui/dropdown-menu";
import exportProjects from "@lib/importExport/exportProjects";
import {useNavigate} from "react-router";
import {useTheme} from "@lib/useTheme";
import {useAppData} from "@lib/useAppData";
import {ButtonGroup} from "@ui/button-group";
import {useEditor} from "@lib/useEditor";
import {FormattedMessage} from "react-intl";

const ManagerHeader = () => {
    const {isDark, toggleTheme} = useTheme();
    const {showEditItem, showEditProject, showImport} = useEditor();
    const {projectsAll, searchQuery, setSearchQuery} = useAppData();
    const navigate = useNavigate();

    return (
        <header className="border-b p-4 flex flex-row items-center justify-start gap-4">
            <div
                className="size-[40px]  bg-indigo-50 dark:bg-indigo-600/30 shrink-0 rounded-lg flex items-center justify-center"
                aria-label="Peggir Pass"
            >
                <KeyRound size={18}/>
            </div>

            <InputGroup>
                <InputGroupAddon>
                    <Search size={17} className="search-icon"/>
                </InputGroupAddon>
                <InputGroupInput
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search items..."
                    aria-label="Search items..."
                />
                {/*    todo - clear button */}
            </InputGroup>

            <ButtonGroup>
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
                            render={<Button variant="default" className="pl-2!"><ChevronDownIcon/></Button>}/>
                        <DropdownMenuContent align="end" className="w-44">
                            <DropdownMenuGroup>
                                <DropdownMenuItem
                                    onClick={() => showEditProject(null)}
                                >
                                    <FolderPlusIcon/>
                                    New project
                                </DropdownMenuItem>
                            </DropdownMenuGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </ButtonGroup>

                <ButtonGroup>
                    <DropdownMenu>
                        <DropdownMenuTrigger
                            render={<Button variant="outline" size="icon"/>}
                            aria-label="About, help and settings"
                        >
                            <EllipsisVertical size={19}/>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end">
                            <DropdownMenuItem
                                onClick={() => navigate('/about')}
                            >
                                <CircleHelp size={16}/>
                                About & help
                            </DropdownMenuItem>

                            <DropdownMenuSeparator/>

                            <DropdownMenuItem onClick={showImport}>
                                <Upload size={16}/>
                                <FormattedMessage id={"import-option"}/>
                            </DropdownMenuItem>

                            <DropdownMenuItem
                                disabled={projectsAll.length === 0}
                                onClick={() => exportProjects(projectsAll)}
                            >
                                <Download size={16}/>
                                <FormattedMessage id={"export-option"}/>
                            </DropdownMenuItem>

                            <DropdownMenuSeparator/>

                            <DropdownMenuItem onClick={toggleTheme}>
                                {isDark
                                    ? <Sun size={16}/>
                                    : <Moon size={16}/>}
                                {isDark ? 'Light mode' : 'Dark mode'}
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </ButtonGroup>
            </ButtonGroup>
        </header>
    );
};

export default ManagerHeader;