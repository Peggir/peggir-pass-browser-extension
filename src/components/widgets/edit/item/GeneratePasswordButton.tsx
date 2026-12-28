import {RefreshCwIcon} from "lucide-react";
import {FormattedMessage, useIntl} from "react-intl";
import {InputGroupButton} from "@ui/input-group";
import {Tooltip, TooltipContent, TooltipTrigger} from "@ui/tooltip";

type Props = {
    onClick: () => void;
};

const GeneratePasswordButton = ({onClick}: Props) => {
    const intl = useIntl();

    return (
        <Tooltip>
            <TooltipTrigger
                render={
                    <InputGroupButton
                        size="icon-xs"
                        aria-label={intl.formatMessage({id: "generate-password"})}
                        onClick={onClick}
                    />
                }
            >
                <RefreshCwIcon/>
            </TooltipTrigger>

            <TooltipContent>
                <FormattedMessage id={"generate-password"}/>
            </TooltipContent>
        </Tooltip>
    );
};

export default GeneratePasswordButton;