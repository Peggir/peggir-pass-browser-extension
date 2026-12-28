import {CheckIcon, TextCursorInputIcon} from "lucide-react";
import {FormattedMessage} from "react-intl";
import type {SecretItem} from "@data/items";
import useAutofill from "@lib/useAutofill";
import {Button} from "@ui/button";

type Props = {
    item: SecretItem,
};

const AutofillButton = ({item}: Props) => {
    const {canFill, isFilling, result, fill} = useAutofill(item);
    const isFilled = result === "filled";

    return (
        <div className={"flex w-full shrink-0 flex-col items-center text-center gap-1"}>
            <Button
                size={"lg"}
                disabled={!canFill || isFilling}
                onClick={fill}
                className={"w-full h-10"}
            >
                {isFilled ? <CheckIcon/> : <TextCursorInputIcon/>}
                <FormattedMessage id={isFilled ? "autofill.filled" : "autofill"}/>
            </Button>

            {
                (result && !isFilled) &&
                <p role={"alert"} className={"text-right text-xs text-destructive"}>
                    <FormattedMessage id={`autofill.${result}`}/>
                </p>
            }
        </div>
    );
};

export default AutofillButton;