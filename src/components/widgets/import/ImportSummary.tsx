import {FormattedMessage} from "react-intl";
import type {MergeResult} from "@lib/importExport/mergeProjects";

type Props = {
    result: MergeResult;
};

const ImportSummary = ({result}: Props) => {
    const {hasChanges, newProjects, newItems, newRules, skippedItems} = result;

    if (!hasChanges) {
        return (
            <p className={"text-xs text-muted-foreground"}>
                <FormattedMessage id={"import.nothing-new"}/>
            </p>
        );
    }

    return (
        <ul className={"flex flex-col gap-1 rounded-lg border px-3 py-2 text-xs"}>
            <li>
                <FormattedMessage
                    id={"import.new-projects"}
                    values={{count: newProjects}}
                />
            </li>

            <li>
                <FormattedMessage
                    id={"import.new-items"}
                    values={{count: newItems}}
                />
            </li>

            <li>
                <FormattedMessage
                    id={"import.new-rules"}
                    values={{count: newRules}}
                />
            </li>

            {
                skippedItems > 0 &&
                <li className={"text-muted-foreground"}>
                    <FormattedMessage
                        id={"import.skipped-items"}
                        values={{count: skippedItems}}
                    />
                </li>
            }
        </ul>
    );
};

export default ImportSummary;