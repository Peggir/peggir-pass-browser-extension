import type {SecretItem} from "@data/items";
import type {Project} from "@data/project";
import {Button} from "@ui/button";
import {EditIcon} from "lucide-react";
import {FormattedMessage} from "react-intl";
import ProjectItemAvatar from "@components/widgets/secrets/details/header/ProjectItemAvatar";
import {useEditor} from "@lib/useEditor";

type Props = {
    project: Project,
    item: SecretItem,
};

const SecretHeader = ({project, item}: Props) => {
    const {showEditItem} = useEditor();

    return (
        <header className={"flex w-full items-center gap-3"}>
            <ProjectItemAvatar
                size={"lg"}
                project={project}
                item={item}
            />

            <h1 className={"line-clamp-2 min-w-0 flex-1 text-lg leading-tight font-semibold wrap-anywhere"}>
                {item.name}
            </h1>

            <Button
                variant={"secondary"}
                onClick={() => showEditItem(item.id)}
            >
                <EditIcon/>
                <FormattedMessage id={"edit"}/>
            </Button>
        </header>
    );
};

export default SecretHeader;