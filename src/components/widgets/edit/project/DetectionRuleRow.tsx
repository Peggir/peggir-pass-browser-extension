import {useId, useMemo} from "react";
import {Controller, useFormContext, useWatch} from "react-hook-form";
import {ChevronDown, Trash2} from "lucide-react";
import type {DetectionMode} from "@data/detectionRule";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuTrigger,
} from "@ui/dropdown-menu";
import {FieldError} from "@ui/field";
import {InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput} from "@ui/input-group";
import {ProjectFormValues} from "@data/project";
import {useIntl} from "react-intl";
import RuleSuggestionButton from "@components/widgets/edit/project/RuleSuggestionButton";

type DetectionModeOption = {
    value: DetectionMode,
    label: string,
    placeholder: string
};

type Props = {
    index: number;
    onRemove: () => void;
};

const DetectionRuleRow = ({index, onRemove}: Props) => {
    const intl = useIntl();
    const {
        control,
        register,
        trigger,
        formState: {errors, isSubmitted},
    } = useFormContext<ProjectFormValues>();
    const mode = useWatch({control, name: `detections.${index}.mode`});
    const modeOptions: DetectionModeOption[] = useMemo(() => ([
        {
            value: "title-contains",
            label: intl.formatMessage({id: "detection-mode.text.label"}),
            placeholder: intl.formatMessage({id: "detection-mode.text.placeholder"}),
        },
        {
            value: "title-regex",
            label: intl.formatMessage({id: "detection-mode.regex.label"}),
            placeholder: intl.formatMessage({id: "detection-mode.regex.placeholder"}),
        },
        {
            value: "url-contains",
            label: intl.formatMessage({id: "detection-mode.url.label"}),
            placeholder: intl.formatMessage({id: "detection-mode.url.placeholder"}),
        },
    ]), [intl]);
    const selectedMode = modeOptions.find(({value}) => value === mode);
    const error = errors.detections?.[index]?.value;
    const errorId = useId();

    return (
        <li className={"flex flex-col gap-1"}>
            <InputGroup>
                <InputGroupAddon align="inline-start">
                    <Controller
                        control={control}
                        name={`detections.${index}.mode`}
                        render={({field}) => (
                            <DropdownMenu>
                                <DropdownMenuTrigger
                                    render={
                                        <InputGroupButton
                                            ref={field.ref}
                                            variant="ghost"
                                            className={"w-28 justify-between"}
                                            onBlur={field.onBlur}
                                        >
                                            {selectedMode?.label}
                                            <ChevronDown/>
                                        </InputGroupButton>
                                    }
                                />

                                <DropdownMenuContent
                                    align="start"
                                    sideOffset={8}
                                    alignOffset={-4}
                                >
                                    <DropdownMenuRadioGroup
                                        value={field.value}
                                        onValueChange={(value) => {
                                            field.onChange(value);
                                            if (isSubmitted) {
                                                void trigger(`detections.${index}.value`);
                                            }
                                        }}
                                    >
                                        {modeOptions.map(({value, label}) => (
                                            <DropdownMenuRadioItem
                                                key={value}
                                                value={value}
                                                closeOnClick
                                            >
                                                {label}
                                            </DropdownMenuRadioItem>
                                        ))}
                                    </DropdownMenuRadioGroup>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        )}
                    />
                </InputGroupAddon>

                <InputGroupInput
                    {...register(`detections.${index}.value`)}
                    className={mode === "title-regex" ? "font-mono" : undefined}
                    placeholder={selectedMode?.placeholder}
                    autoComplete="off"
                    spellCheck={false}
                    aria-invalid={!!error}
                    aria-describedby={errorId}
                />

                <InputGroupAddon align="inline-end">
                    <RuleSuggestionButton index={index}/>
                    <InputGroupButton
                        variant="destructive"
                        size="icon-xs"
                        aria-label={intl.formatMessage({id: "remove-rule"})}
                        onClick={onRemove}
                    >
                        <Trash2/>
                    </InputGroupButton>
                </InputGroupAddon>
            </InputGroup>

            <FieldError
                id={errorId}
                className={"pl-2"}
                errors={[error]}
            />
        </li>
    );
};

export default DetectionRuleRow;