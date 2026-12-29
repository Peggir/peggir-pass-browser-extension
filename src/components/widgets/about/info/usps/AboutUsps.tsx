import {AppWindowIcon, CodeXmlIcon, FlaskConicalIcon, ShieldCheckIcon} from "lucide-react";
import AboutUsp from "@components/widgets/about/info/usps/AboutUsp";

const AboutUsps = () => {
    return (
        <ul className={"flex flex-col gap-4"}>
            <AboutUsp
                icon={<FlaskConicalIcon/>}
                titleId={"about.developers"}
                descriptionId={"about.developers.description"}
            />

            <AboutUsp
                icon={<ShieldCheckIcon/>}
                titleId={"about.privacy"}
                descriptionId={"about.privacy.description"}
            />

            <AboutUsp
                icon={<AppWindowIcon/>}
                titleId={"about.access"}
                descriptionId={"about.access.description"}
            />

            <AboutUsp
                icon={<CodeXmlIcon/>}
                titleId={"about.open-source"}
                descriptionId={"about.open-source.description"}
            />
        </ul>
    );
};

export default AboutUsps;