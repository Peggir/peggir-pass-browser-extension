import {useId, useState} from "react";
import {EyeIcon, EyeOffIcon} from "lucide-react";
import {useFormContext, useWatch} from "react-hook-form";
import {FormattedMessage, useIntl} from "react-intl";
import {twJoin} from "tailwind-merge";
import {ItemFormValues, loginItemMaxLengths} from "@data/items";
import {createPassword} from "@lib/password";
import usePasswordOptions from "@lib/usePasswordOptions";
import {Field, FieldError} from "@ui/field";
import {InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput} from "@ui/input-group";
import GeneratePasswordButton from "./GeneratePasswordButton";
import PasswordOptionsMenu from "./PasswordOptionsMenu";
import FormLabel from "@components/widgets/form/FormLabel";

const ItemPasswordField = () => {
    const intl = useIntl();
    const fieldId = useId();
    const [isRevealed, setRevealed] = useState(false);
    const {options, updateOptions} = usePasswordOptions();
    const {control, register, setValue, formState: {errors}} = useFormContext<ItemFormValues>();
    const password = useWatch({control, name: "password"});
    const generate = () => {
        setValue("password", createPassword(options), {shouldDirty: true, shouldValidate: true});
        setRevealed(true);
    };

    return (
        <Field data-invalid={!!errors.password}>
            <FormLabel
                htmlFor={fieldId}
                tip={
                    <FormattedMessage
                        id={"character-count"}
                        values={{count: password.length, max: loginItemMaxLengths.password}}
                    />
                }
            >
                <FormattedMessage id={"password"}/>
            </FormLabel>

            <InputGroup>
                <InputGroupInput
                    {...register("password")}
                    id={fieldId}
                    type={isRevealed ? "text" : "password"}
                    className={twJoin(isRevealed && "font-mono")}
                    autoComplete="new-password"
                    maxLength={loginItemMaxLengths.password}
                    spellCheck={false}
                    aria-invalid={!!errors.password}
                    aria-describedby={`${fieldId}-error`}
                />

                <InputGroupAddon align="inline-end">
                    <InputGroupButton
                        size="icon-xs"
                        aria-label={intl.formatMessage({id: isRevealed ? "conceal" : "reveal"})}
                        onClick={() => setRevealed((previous) => !previous)}
                    >
                        {isRevealed ? <EyeOffIcon/> : <EyeIcon/>}
                    </InputGroupButton>
                    <GeneratePasswordButton onClick={generate}/>
                    <PasswordOptionsMenu
                        options={options}
                        onChange={updateOptions}
                    />
                </InputGroupAddon>
            </InputGroup>

            <FieldError
                id={`${fieldId}-error`}
                errors={[errors.password]}
            />
        </Field>
    );
};

export default ItemPasswordField;