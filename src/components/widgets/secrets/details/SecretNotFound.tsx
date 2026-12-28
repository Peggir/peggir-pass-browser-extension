import {KeyRound} from "lucide-react";
import {FormattedMessage} from "react-intl";
import {Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle} from "@ui/empty";

const SecretNotFound = () => {
    return (
        <Empty>
            <EmptyHeader>
                <EmptyMedia variant={"icon"}>
                    <KeyRound/>
                </EmptyMedia>
                <EmptyTitle>
                    <FormattedMessage id={"item-not-found"}/>
                </EmptyTitle>
                <EmptyDescription>
                    <FormattedMessage id={"item-not-found.description"}/>
                </EmptyDescription>
            </EmptyHeader>
        </Empty>
    );
};

export default SecretNotFound;