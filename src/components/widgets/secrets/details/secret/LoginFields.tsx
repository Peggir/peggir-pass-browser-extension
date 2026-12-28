import {useIntl} from "react-intl";
import type {LoginItem} from "@data/items";
import SecretField from "@components/widgets/secrets/details/secret/SecretField";
import PasswordField from "@components/widgets/secrets/details/secret/PasswordField";

type Props = {
    item: LoginItem,
};

const LoginFields = ({item}: Props) => {
    const intl = useIntl();

    return (
        <ul className={"flex w-full flex-col divide-y overflow-hidden rounded-lg border"}>
            <SecretField
                label={intl.formatMessage({id: "username"})}
                value={item.username}
            />
            <PasswordField password={item.password}/>
        </ul>
    );
};

export default LoginFields;