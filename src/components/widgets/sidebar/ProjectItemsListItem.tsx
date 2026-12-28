import {Avatar, AvatarFallback, AvatarImage} from "@ui/avatar";
import {Link, useParams} from "react-router";
import {SecretItem} from "@data/items";
import {Project} from "@data/project";
import {twJoin} from "tailwind-merge";

type Props = {
    project: Project,
    item: SecretItem,
};

const ProjectItemsListItem = ({project, item}: Props) => {
    const {itemId} = useParams();

    return (
        <Link
            className={twJoin(
                "transition-colors p-2 w-full flex flex-row items-center justify-start gap-2 rounded-lg",
                "not-aria-selected:hover:bg-indigo-50 not-aria-selected:dark:hover:bg-indigo-600/20 aria-selected:bg-indigo-50 aria-selected:dark:bg-indigo-600/20",
            )}
            to={`/item/${item.id}`}
            aria-selected={itemId === item.id}
        >
            <Avatar className="rounded-lg after:rounded-lg">
                <AvatarImage
                    className="rounded-lg"
                    src={
                        project.iconSvg
                            ? `data:image/svg+xml,${encodeURIComponent(project.iconSvg)}`
                            : undefined
                    }
                    alt={item.name}
                />
                <AvatarFallback className="rounded-lg text-xs">
                    {item.name.trim().slice(0, 2).toUpperCase()}
                </AvatarFallback>
            </Avatar>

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