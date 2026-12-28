import {useId, useMemo} from "react";
import {PlusIcon} from "lucide-react";
import {Controller, useFormContext} from "react-hook-form";
import {FormattedMessage, useIntl} from "react-intl";
import type {ItemFormValues} from "@data/items";
import filterProjects from "@lib/filterProjects";
import {useAppData} from "@lib/useAppData";
import {Field, FieldError, FieldLabel} from "@ui/field";
import {Select, SelectContent, SelectGroup, SelectItem, SelectSeparator, SelectTrigger, SelectValue,} from "@ui/select";

const newProjectValue = "new-project";

type Props = {
    onCreateProject: () => void;
};

const ItemProjectField = ({onCreateProject}: Props) => {
    const intl = useIntl();
    const fieldId = useId();
    const {projectsAll} = useAppData();
    const {control, formState: {errors}} = useFormContext<ItemFormValues>();
    const options = useMemo(
        () => filterProjects(projectsAll, "").map(({id, name}) => ({value: id, label: name})),
        [projectsAll],
    );

    return (
        <Field data-invalid={!!errors.projectId}>
            <FieldLabel htmlFor={fieldId}>
                <FormattedMessage id={"project"}/>
            </FieldLabel>

            <Controller
                control={control}
                name={"projectId"}
                render={({field}) => (
                    <Select
                        items={options}
                        value={field.value || null}
                        onValueChange={(value) => {
                            if (value === newProjectValue) {
                                onCreateProject();
                            } else {
                                field.onChange(value);
                            }
                        }}
                    >
                        <SelectTrigger
                            ref={field.ref}
                            id={fieldId}
                            className={"w-full"}
                            onBlur={field.onBlur}
                            aria-invalid={!!errors.projectId}
                            aria-describedby={`${fieldId}-error`}
                        >
                            <SelectValue placeholder={intl.formatMessage({id: "select-project"})}/>
                        </SelectTrigger>

                        <SelectContent alignItemWithTrigger={false}>
                            <SelectGroup>
                                <SelectItem value={newProjectValue}>
                                    <span className={"flex items-center gap-2"}>
                                        <PlusIcon/>
                                        <FormattedMessage id={"new-project"}/>
                                    </span>
                                </SelectItem>
                            </SelectGroup>

                            {options.length > 0 &&
                                <>
                                    <SelectSeparator/>
                                    <SelectGroup>
                                        {options.map(({value, label}) =>
                                            <SelectItem
                                                key={value}
                                                value={value}
                                            >
                                                {label}
                                            </SelectItem>
                                        )}
                                    </SelectGroup>
                                </>
                            }
                        </SelectContent>
                    </Select>
                )}
            />

            <FieldError
                id={`${fieldId}-error`}
                errors={[errors.projectId]}
            />
        </Field>
    );
};

export default ItemProjectField;