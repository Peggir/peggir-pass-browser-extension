import {Link} from "react-router";
import {FormattedMessage} from "react-intl";


const ProjectItemsEmptyState = () => {
    // todo - should be button
    return (
        <Link
            className={"transition-colors text-muted-foreground hover:text-foreground text-xs ml-4"}
            to={"#"}
        >
            {"+ "}
            <FormattedMessage id={"new-item"}/>
        </Link>
    );
};

export default ProjectItemsEmptyState;