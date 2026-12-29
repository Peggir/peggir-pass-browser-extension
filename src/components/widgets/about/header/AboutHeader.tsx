import {ArrowLeftIcon} from "lucide-react";
import {FormattedMessage, useIntl} from "react-intl";
import {useNavigate} from "react-router";
import {Button} from "@ui/button";

const AboutHeader = () => {
    const intl = useIntl();
    const navigate = useNavigate();

    return (
        <header className={"flex shrink-0 items-center gap-2 border-b p-4"}>
            <Button
                variant={"ghost"}
                size={"icon-lg"}
                aria-label={intl.formatMessage({id: "back"})}
                onClick={() => navigate("/")}
            >
                <ArrowLeftIcon/>
            </Button>

            <h1 className={"text-sm font-medium"}>
                <FormattedMessage id={"about"}/>
            </h1>
        </header>
    );
};

export default AboutHeader;