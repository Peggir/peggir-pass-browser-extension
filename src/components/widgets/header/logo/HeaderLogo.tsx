import {Link} from "react-router";
import {useIntl} from "react-intl";
import AppLogo from "@components/widgets/logo/AppLogo";

const HeaderLogo = () => {
    const intl = useIntl();
    return (
        <Link
            to={"/"}
            className={"shrink-0 rounded-full"}
            aria-label={intl.formatMessage({id: "app.title"})}
        >
            <AppLogo className={"size-8"}/>
        </Link>
    );
};

export default HeaderLogo;