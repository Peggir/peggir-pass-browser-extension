import {FormattedMessage} from "react-intl";

type Props = {
    note: string,
};

const SecretNote = ({note}: Props) => {
    if (note.trim() === "") {
        return <></>;
    }

    return (
        <section className={"flex w-full flex-col gap-0.5 rounded-lg border px-3 py-2"}>
            <h2 className={"text-xs text-muted-foreground"}>
                <FormattedMessage id={"note"}/>
            </h2>

            <p className={"text-sm wrap-anywhere whitespace-pre-wrap"}>
                {note}
            </p>
        </section>
    );
};

export default SecretNote;