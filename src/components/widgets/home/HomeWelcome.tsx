import {Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle} from "@ui/empty";
import {FoldersIcon, KeyRound} from "lucide-react";
import {Button} from "@ui/button";
import {useEditor} from "@lib/useEditor";
import {FormattedMessage} from "react-intl";
import AppLogo from "@components/widgets/logo/AppLogo";


const HomeWelcome = () => {
    const {showEditProject, showEditItem} = useEditor();
    return (
        <Empty>
            <EmptyHeader>
                <EmptyMedia>
                    <AppLogo className={"size-14"}/>
                </EmptyMedia>
                <EmptyTitle>
                    <FormattedMessage id={"welcome-to-app"}/>
                </EmptyTitle>
                <EmptyDescription>
                    <FormattedMessage id={"app-description"}/>
                </EmptyDescription>
            </EmptyHeader>

            <EmptyContent className="flex-row justify-center gap-2">
                <Button
                    variant={"outline"}
                    onClick={() => showEditProject(null)}
                >
                    <FoldersIcon data-icon="inline-start"/>
                    <FormattedMessage id={"create-project"}/>
                </Button>

                <Button
                    variant="outline"
                    onClick={() => showEditItem(null)}
                >
                    <KeyRound data-icon="inline-start"/>
                    <FormattedMessage id={"new-item"}/>
                </Button>
            </EmptyContent>
        </Empty>
    );
};

export default HomeWelcome;