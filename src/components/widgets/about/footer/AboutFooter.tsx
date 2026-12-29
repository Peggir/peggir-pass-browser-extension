import {FormattedMessage} from "react-intl";
import {links} from "@data/links";
import TextLink from "@components/widgets/about/info/links/TextLink";

const AboutFooter = () => {
    return (
        <footer
            className={"flex shrink-0 items-center justify-between gap-4 border-t px-6 py-3 text-xs text-muted-foreground"}
        >
            <p>
                <FormattedMessage id={"copyright"}/>
            </p>

            <nav className={"flex items-center gap-4"}>
                <TextLink href={links.website.privacy}>
                    <FormattedMessage id={"privacy-statement"}/>
                </TextLink>

                <TextLink href={links.website.terms}>
                    <FormattedMessage id={"terms-and-conditions"}/>
                </TextLink>
            </nav>
        </footer>
    );
};

export default AboutFooter;