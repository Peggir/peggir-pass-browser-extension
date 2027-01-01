import {FilterXIcon} from "lucide-react";
import {FormattedMessage} from "react-intl";
import {useAppData} from "@lib/useAppData";
import {Button} from "@ui/button";
import {Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle} from "@ui/empty";

const ProjectsListEmptyState = () => {
    const {setSearchQuery, setHiddenProjectIds} = useAppData();

    const resetFilters = () => {
        setSearchQuery("");
        setHiddenProjectIds([]);
    };

    return (
        <Empty>
            <EmptyHeader>
                <EmptyMedia variant={"icon"}>
                    <FilterXIcon/>
                </EmptyMedia>
                <EmptyTitle>
                    <FormattedMessage id={"no-results"}/>
                </EmptyTitle>
                <EmptyDescription>
                    <FormattedMessage id={"no-results.description"}/>
                </EmptyDescription>
            </EmptyHeader>

            <EmptyContent>
                <Button
                    variant={"destructive"}
                    onClick={resetFilters}
                >
                    <FormattedMessage id={"reset-filters"}/>
                </Button>
            </EmptyContent>
        </Empty>
    );
};

export default ProjectsListEmptyState;