import {useState} from "react";
import {EyeIcon, EyeOffIcon} from "lucide-react";
import {FormattedMessage, useIntl} from "react-intl";
import {DropdownMenuItem} from "@ui/dropdown-menu";
import SecretField from "@components/widgets/secrets/details/secret/SecretField";

const maskedPassword = "•".repeat(10);

type Props = {
    password: string,
};

const PasswordField = ({password}: Props) => {
    const intl = useIntl();
    const [isRevealed, setRevealed] = useState(false);

    return (
        <SecretField
            label={intl.formatMessage({id: "password"})}
            value={password}
            displayValue={isRevealed ? password : maskedPassword}
            isMonospace={isRevealed}
            menuItems={
                <DropdownMenuItem
                    onClick={() => setRevealed((previous) => !previous)}
                >
                    {
                        isRevealed
                            ? <EyeOffIcon/>
                            : <EyeIcon/>
                    }

                    <FormattedMessage id={isRevealed ? "conceal" : "reveal"}/>
                </DropdownMenuItem>
            }
        />
    );
};

export default PasswordField;