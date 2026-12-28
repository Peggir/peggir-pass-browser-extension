import {Avatar, AvatarFallback, AvatarImage} from "@ui/avatar";
import {Project} from "@data/project";
import {SecretItem} from "@data/items";
import {twJoin} from "tailwind-merge";

type Props = {
    size?: "sm" | "lg",
    project: Project,
    item: SecretItem,
};

const ProjectItemAvatar = ({project, item, size = "sm"}: Props) => {
    return (
        <Avatar
            className={twJoin(
                "rounded-lg after:rounded-lg",
                size === "lg" ? "size-12" : "",
            )}
        >
            <AvatarImage
                className="rounded-lg"
                src={
                    project.iconSvg
                        ? `data:image/svg+xml,${encodeURIComponent(project.iconSvg)}`
                        : undefined
                }
                alt={item.name}
            />
            <AvatarFallback
                className={twJoin(
                    "rounded-lg",
                    size === "sm" ? "text-xs" : "",
                )}
            >
                {item.name.trim().slice(0, 2).toUpperCase()}
            </AvatarFallback>
        </Avatar>
    );
};

export default ProjectItemAvatar;