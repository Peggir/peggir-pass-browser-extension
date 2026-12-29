import {KeyRound} from "lucide-react";
import {FormattedMessage} from "react-intl";
import {links} from "@data/links";
import TextLink from "@components/widgets/about/info/links/TextLink";

type Props = {
    version: string,
};

const AboutApp = ({version}: Props) => {
    return (
        <section
            className={"flex w-72 shrink-0 flex-col items-center justify-center gap-4 border-r p-6 text-center"}
        >
            {/* TODO - Reusable actual logo */}
            <div
                className={"flex size-16 items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-600/30"}
            >
                <KeyRound size={28}/>
            </div>

            <div className={"flex flex-col gap-1"}>
                <h2 className={"text-xl font-semibold"}>
                    <FormattedMessage id={"app.title"}/>
                </h2>
                <p className={"text-xs text-muted-foreground"}>
                    <FormattedMessage id={"version"} values={{version}}/>
                </p>
            </div>

            <p className={"text-sm text-balance text-muted-foreground"}>
                <FormattedMessage id={"about.description"}/>
            </p>

            <p className={"text-xs text-muted-foreground"}>
                <FormattedMessage
                    id={"about.developed-by"}
                    values={{
                        peggir: (
                            <TextLink
                                key={"peggir"}
                                href={links.peggir}
                            >
                                Peggir
                            </TextLink>
                        ),
                    }}
                />
            </p>
        </section>
    );
};

export default AboutApp;