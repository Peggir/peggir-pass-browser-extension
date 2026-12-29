import PopupCard from "@components/widgets/layout/PopupCard";
import AboutInfo from "@components/widgets/about/info/AboutInfo";
import AboutHeader from "@components/widgets/about/header/AboutHeader";
import AboutFooter from "@components/widgets/about/footer/AboutFooter";

type Props = {
    version: string,
};

const AboutOverview = ({version}: Props) => {
    return (
        <PopupCard className={"flex flex-col"}>
            <AboutHeader/>
            <AboutInfo version={version}/>
            <AboutFooter/>
        </PopupCard>
    );
};

export default AboutOverview;