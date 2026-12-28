import {SlidersHorizontalIcon} from "lucide-react";
import {FormattedMessage, useIntl} from "react-intl";
import {characterTypes, passwordLengths, type PasswordOptions} from "@lib/password";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from "@ui/dropdown-menu";
import {InputGroupButton} from "@ui/input-group";

type Props = {
    options: PasswordOptions;
    onChange: (changes: Partial<PasswordOptions>) => void;
};

const PasswordOptionsMenu = ({options, onChange}: Props) => {
    const intl = useIntl();
    const selectedTypes = characterTypes.filter((type) => options[type]);

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                render={
                    <InputGroupButton
                        size="icon-xs"
                        aria-label={intl.formatMessage({id: "password-options"})}
                    />
                }
            >
                <SlidersHorizontalIcon/>
            </DropdownMenuTrigger>

            {/* Without stopPropagation, a click in the menu moves the focus to the password field. */}
            <DropdownMenuContent
                align="end"
                sideOffset={8}
                className={"w-48"}
                onClick={(event) => event.stopPropagation()}
            >
                <DropdownMenuGroup>
                    <DropdownMenuLabel>
                        <FormattedMessage id={"password-options"}/>
                    </DropdownMenuLabel>

                    <DropdownMenuSub>
                        <DropdownMenuSubTrigger>
                            <FormattedMessage id={"password-length"} values={{length: options.length}}/>
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent>
                            <DropdownMenuRadioGroup
                                value={options.length}
                                onValueChange={(length: number) => onChange({length})}
                            >
                                {passwordLengths.map((length) =>
                                    <DropdownMenuRadioItem
                                        key={length}
                                        value={length}
                                    >
                                        {length}
                                    </DropdownMenuRadioItem>
                                )}
                            </DropdownMenuRadioGroup>
                        </DropdownMenuSubContent>
                    </DropdownMenuSub>
                </DropdownMenuGroup>

                <DropdownMenuSeparator/>

                <DropdownMenuGroup>
                    {characterTypes.map((type) => (
                        <DropdownMenuCheckboxItem
                            key={type}
                            checked={options[type]}
                            disabled={options[type] && selectedTypes.length === 1}
                            onCheckedChange={(checked) => onChange({[type]: checked})}
                        >
                            <FormattedMessage id={`password-characters.${type}`}/>
                        </DropdownMenuCheckboxItem>
                    ))}
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default PasswordOptionsMenu;