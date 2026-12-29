import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@ui/dropdown-menu";
import {Button} from "@ui/button";
import {CircleHelp, Download, EllipsisVertical, Moon, Sun, Upload} from "lucide-react";
import {FormattedMessage, useIntl} from "react-intl";
import exportProjects from "@lib/importExport/exportProjects";
import {ButtonGroup} from "@ui/button-group";
import {useTheme} from "@lib/useTheme";
import {useEditor} from "@lib/useEditor";
import {useAppData} from "@lib/useAppData";
import {useNavigate} from "react-router";


const SecondaryActions = () => {
    const intl = useIntl();
    const {isDark, toggleTheme} = useTheme();
    const {showImport} = useEditor();
    const {projectsAll} = useAppData();
    const navigate = useNavigate();

    return (
        <ButtonGroup>
            <DropdownMenu>
                <DropdownMenuTrigger
                    render={
                        <Button
                            variant="outline"
                            size="icon"
                        />
                    }
                    aria-label={intl.formatMessage({id: "options"})}
                >
                    <EllipsisVertical size={19}/>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={toggleTheme}>
                        {
                            isDark
                                ? <Sun size={16}/>
                                : <Moon size={16}/>
                        }
                        <FormattedMessage id={isDark ? "light-mode" : "dark-mode"}/>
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

                    <DropdownMenuItem
                        onClick={() => navigate('/about')}
                    >
                        <CircleHelp size={16}/>
                        <FormattedMessage id={"about-and-help"}/>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </ButtonGroup>
    );
};

export default SecondaryActions;