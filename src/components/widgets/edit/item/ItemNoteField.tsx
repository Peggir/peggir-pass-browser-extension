import {useId} from "react";
import {useFormContext, useWatch} from "react-hook-form";
import {FormattedMessage} from "react-intl";
import {ItemFormValues, loginItemMaxLengths} from "@data/items";
import {Field, FieldError} from "@ui/field";
import {InputGroup, InputGroupAddon, InputGroupText, InputGroupTextarea} from "@ui/input-group";
import FormLabel from "@components/widgets/form/FormLabel";

const ItemNoteField = () => {
    const fieldId = useId();
    const {control, register, formState: {errors}} = useFormContext<ItemFormValues>();
    const note = useWatch({control, name: "note"});
    const isTooLong = note.length > loginItemMaxLengths.note;

    return (
        <Field data-invalid={!!errors.note}>
            <FormLabel
                htmlFor={fieldId}
                tip={<FormattedMessage id={"optional"}/>}
            >
                <FormattedMessage id={"note"}/>
            </FormLabel>

            <InputGroup>
                <InputGroupTextarea
                    {...register("note")}
                    id={fieldId}
                    aria-invalid={isTooLong || !!errors.note}
                    aria-describedby={`${fieldId}-count ${fieldId}-error`}
                />

                <InputGroupAddon align="block-end">
                    <InputGroupText className="text-xs text-muted-foreground">
                        <FormattedMessage
                            id={"character-count"}
                            values={{count: note.length, max: loginItemMaxLengths.note}}
                        />
                    </InputGroupText>
                </InputGroupAddon>
            </InputGroup>

            <FieldError
                id={`${fieldId}-error`}
                errors={[errors.note]}
            />
        </Field>
    );
};

export default ItemNoteField;