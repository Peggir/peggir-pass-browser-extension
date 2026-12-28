import type {SecretItem} from "@data/items";
import type {Project} from "@data/project";
import TopBar from "@components/widgets/secrets/details/topBar/TopBar";
import AutofillButton from "@components/widgets/secrets/details/AutofillButton";
import SecretHeader from "@components/widgets/secrets/details/header/SecretHeader";
import LoginFields from "@components/widgets/secrets/details/secret/LoginFields";
import SecretNote from "@components/widgets/secrets/details/note/SecretNote";

type Props = {
    project: Project,
    item: SecretItem,
};

const SecretDetails = ({project, item}: Props) => {
    return (
        <article className={"flex w-full flex-col gap-4"}>
            <TopBar project={project}/>
            <SecretHeader
                project={project}
                item={item}
            />
            <LoginFields item={item}/>
            <AutofillButton item={item}/>
            <SecretNote note={item.note}/>
        </article>
    );
};

export default SecretDetails;