import HeaderLogo from "@components/widgets/header/logo/HeaderLogo";
import HeaderOptions from "@components/widgets/header/options/HeaderOptions";
import HeaderSearch from "@components/widgets/header/search/HeaderSearch";

const ManagerHeader = () => {
    return (
        <header className="border-b p-4 flex flex-row items-center justify-start gap-4">
            <HeaderLogo/>
            <HeaderSearch/>
            <HeaderOptions/>
        </header>
    );
};

export default ManagerHeader;