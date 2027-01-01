import {Link, useParams} from "react-router";
import {SecretItem} from "@data/items";
import {Project} from "@data/project";
import {cn} from "cn";
import ProjectItemAvatar from "@components/widgets/secrets/details/header/ProjectItemAvatar";
import useScrollIntoView from "@lib/useScrollIntoView";

type Props = {
    project: Project,
    item: SecretItem,
};

const ProjectItemsListItem = ({project, item}: Props) => {
    const {itemId} = useParams();
    const isSelected = itemId === item.id;
    const ref = useScrollIntoView<HTMLAnchorElement>(isSelected);

    return (
        <Link
            ref={ref}
            className={cn(
                "transition-colors p-2 w-full flex flex-row items-center justify-start gap-2 rounded-lg",
                "not-aria-selected:hover:bg-indigo-50 not-aria-selected:dark:hover:bg-indigo-600/20 aria-selected:bg-indigo-50 aria-selected:dark:bg-indigo-600/20",
            )}
            to={`/item/${item.id}`}
            aria-selected={isSelected}
        >
            <ProjectItemAvatar
                project={project}
                item={item}
            />

            <div className={"flex min-w-0 flex-1 flex-col"}>
                <p className={"text-sm truncate"}>
                    {item.name}
                </p>

                <p className={"text-xs text-muted-foreground truncate"}>
                    {item.username}
                </p>
            </div>
        </Link>
    );
};

export default ProjectItemsListItem;