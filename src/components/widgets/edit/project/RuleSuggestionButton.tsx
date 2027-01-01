import {WandSparklesIcon} from "lucide-react";
import {useFormContext, useWatch} from "react-hook-form";
import {FormattedMessage, useIntl} from "react-intl";
import type {DetectionMode} from "@data/detectionRule";
import type {ProjectFormValues} from "@data/project";
import getRuleSuggestion from "@lib/getRuleSuggestion";
import useCurrentPage from "@lib/useCurrentPage";
import {InputGroupButton} from "@ui/input-group";
import {Tooltip, TooltipContent, TooltipTrigger} from "@ui/tooltip";

const labelIds: Record<DetectionMode, string> = {
    "title-contains": "use-page-title",
    "title-regex": "use-page-title",
    "url-contains": "use-page-url",
};

type Props = {
    index: number;
};

const RuleSuggestionButton = ({index}: Props) => {
    const intl = useIntl();
    const page = useCurrentPage();
    const {control, setFocus, setValue, formState: {isSubmitted}} = useFormContext<ProjectFormValues>();
    const mode = useWatch({control, name: `detections.${index}.mode`});
    const suggestion = page ? getRuleSuggestion(mode, page) : "";

    if (suggestion === "") {
        return null;
    }

    const fillIn = () => {
        setValue(
            `detections.${index}.value`,
            suggestion,
            {shouldDirty: true, shouldValidate: isSubmitted},
        );
        setFocus(`detections.${index}.value`);
    };

    return (
        <Tooltip>
            <TooltipTrigger
                render={
                    <InputGroupButton
                        size={"icon-xs"}
                        aria-label={intl.formatMessage({id: labelIds[mode]})}
                        onClick={fillIn}
                    >
                        <WandSparklesIcon/>
                    </InputGroupButton>
                }
            />

            <TooltipContent>
                <FormattedMessage id={labelIds[mode]}/>
            </TooltipContent>
        </Tooltip>
    );
};

export default RuleSuggestionButton;