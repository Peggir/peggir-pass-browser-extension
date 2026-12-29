import {BugIcon, CodeXmlIcon, GlobeIcon, StoreIcon, TagIcon} from "lucide-react";
import {links} from "@data/links";
import AboutLink from "./AboutLink";

const AboutLinks = () => {
    return (
        <ul className={"flex flex-col divide-y overflow-hidden rounded-lg border"}>
            <AboutLink
                icon={<GlobeIcon/>}
                labelId={"about.website"}
                href={links.website.home}
            />
            <AboutLink
                icon={<CodeXmlIcon/>}
                labelId={"about.github"}
                href={links.github.home}
            />
            <AboutLink
                icon={<TagIcon/>}
                labelId={"about.releases"}
                href={links.github.releases}
            />
            <AboutLink
                icon={<BugIcon/>}
                labelId={"about.report-problem"}
                href={links.github.issues}
            />
            <AboutLink
                icon={<StoreIcon/>}
                labelId={"about.chrome-web-store"}
                href={links.chromeWebStore}
            />
        </ul>
    );
};

export default AboutLinks;