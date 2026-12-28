import type {SecretItem} from "@data/items";
import type {Project} from "@data/project";
import ProjectItemAvatar from "@components/widgets/secrets/details/header/ProjectItemAvatar";
import SecretActions from "@components/widgets/secrets/details/header/SecretActions";

type Props = {
    project: Project,
    item: SecretItem,
};

const SecretHeader = ({project, item}: Props) => {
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

            <SecretActions item={item}/>
        </header>
    );
};

export default SecretHeader;