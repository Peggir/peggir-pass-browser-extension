import {ScrollArea} from "@ui/scroll-area";
import AboutLinks from "@components/widgets/about/info/links/AboutLinks";
import AboutUsps from "@components/widgets/about/info/usps/AboutUsps";
import AboutApp from "@components/widgets/about/info/AboutApp";

type Props = {
    version: string,
}

const AboutInfo = ({version}: Props) => {
    return (
        <div className={"flex min-h-0 flex-1"}>
            <AboutApp version={version}/>

            <ScrollArea className={"h-full min-w-0 flex-1"}>
                <div className={"flex flex-col gap-6 p-6"}>
                    <AboutUsps/>
                    <AboutLinks/>
                </div>
            </ScrollArea>
        </div>
    );
};

export default AboutInfo;