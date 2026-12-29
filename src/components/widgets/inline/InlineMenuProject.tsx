import type {SecretItem} from "@data/items";
import type {Project} from "@data/project";
import InlineMenuItem from "@components/widgets/inline/InlineMenuItem";

type Props = {
    project: Project,
    onSelect: (item: SecretItem) => void,
    onOpenDetails: (item: SecretItem) => void,
};

const InlineMenuProject = ({project, onSelect, onOpenDetails}: Props) => {
    return (
        <div
            role={"group"}
            aria-label={project.name}
        >
            <p className={"truncate px-2 py-1 text-xs text-muted-foreground"}>
                {project.name}
            </p>

            {project.items.map((item) =>
                <InlineMenuItem
                    key={item.id}
                    item={item}
                    iconSvg={project.iconSvg}
                    onSelect={() => onSelect(item)}
                    onOpenDetails={() => onOpenDetails(item)}
                />
            )}
        </div>
    );
};

export default InlineMenuProject;