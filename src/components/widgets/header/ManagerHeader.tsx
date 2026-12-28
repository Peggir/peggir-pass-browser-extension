import {
    ChevronDownIcon,
    CircleHelp,
    Download,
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
import {useRef} from "react";
import {useNavigate} from "react-router";
import {useTheme} from "@lib/useTheme";
import {useAppData} from "@lib/useAppData";
import {ButtonGroup} from "@ui/button-group";
import {useEditor} from "@lib/useEditor";

const ManagerHeader = () => {
    const {isDark, toggleTheme} = useTheme();
    const {showEditProject} = useEditor();
    const {searchQuery, setSearchQuery} = useAppData();
    const navigate = useNavigate();
    // const [error, setError] = useState('');
    const fileRef = useRef<HTMLInputElement>(null);
    const importFile = async (file?: File) => {
        if (!file) return;

        // try {
        //     const incoming = parseImport(await file.text());
        //     const replace = window.confirm(
        //         'Replace all existing data? OK = replace, Cancel = merge.'
        //     );
        //
        //     await updateData(
        //         replace ? incoming : mergeData(data, incoming)
        //     );
        //
        //     // setProjectId(null);
        //     // setItemId(null);
        //     // setPanel('empty');
        //     // setError('');
        // } catch {
        //     // setError('Import failed: invalid JSON, unsupported schema or storage error.');
        // } finally {
        //     if (fileRef.current) {
        //         fileRef.current.value = '';
        //     }
        // }
    };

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

            {/*<div className={"flex flex-row items-center justify-start gap-2"}>*/}
            <ButtonGroup>
                {/*<Button*/}
                {/*    variant="default"*/}
                {/*    className="new-item-button"*/}
                {/*    onClick={() => {*/}
                {/*        // setItemId(null);*/}
                {/*        // setPanel('item');*/}
                {/*    }}*/}
                {/*>*/}
                {/*    <Plus size={17}/>*/}
                {/*    New item*/}
                {/*</Button>*/}
                <ButtonGroup>
                    <Button
                        variant="default"
                        onClick={() => {
                            // setItemId(null);
                            // setPanel('item');
                        }}
                    >
                        <Plus size={17}/>
                        New item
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
                        <CircleHelp size={19}/>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end">
                        <DropdownMenuItem
                            onClick={() => navigate('/about')}
                        >
                            <CircleHelp size={16}/>
                            About & help
                        </DropdownMenuItem>

                        <DropdownMenuItem
                            onClick={() => {
                                // if (data !== null)
                                // exportData(data);
                            }}
                        >
                            <Download size={16}/>
                            Export JSON
                        </DropdownMenuItem>

                        <DropdownMenuItem
                            onClick={() => fileRef.current?.click()}
                        >
                            <Upload size={16}/>
                            Import JSON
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

            <input
                ref={fileRef}
                type="file"
                accept="application/json,.json"
                hidden
                onChange={(event) =>
                    void importFile(event.target.files?.[0])
                }
            />
        </header>
    );
};

export default ManagerHeader;