import {KeyRound} from "lucide-react";
import {Link} from "react-router";
import {useIntl} from "react-intl";

const HeaderLogo = () => {
    const intl = useIntl();
    return (
        <Link
            to={"/"}
            aria-label={intl.formatMessage({id: "app.title"})}
        >
            <div
                className="size-[40px]  bg-indigo-50 dark:bg-indigo-600/30 shrink-0 rounded-lg flex items-center justify-center"
            >
                <KeyRound size={18}/>
            </div>
        </Link>
    );
};

export default HeaderLogo;