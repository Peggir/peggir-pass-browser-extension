import {useFieldArray, useFormContext} from "react-hook-form";
import {Plus} from "lucide-react";
import {Button} from "@ui/button";
import {FieldDescription, FieldLegend, FieldSet} from "@ui/field";
import DetectionRuleRow from "./DetectionRuleRow";
import {Fragment} from "react";
import {ProjectFormValues} from "@data/project";
import {FormattedMessage} from "react-intl";

const DetectionRulesField = () => {
    const {control} = useFormContext<ProjectFormValues>();
    const {fields, append, remove} = useFieldArray({
        control,
        name: "detections",
        keyName: "fieldKey",
    });
    const addRule = () => append(
        {
            id: crypto.randomUUID(),
            mode: "title-contains",
            value: "",
        },
        {
            focusName: `detections.${fields.length}.value`,
        },
    );

    return (
        <FieldSet>
            <FieldLegend variant="label">
                <FormattedMessage id={"detection-rules"}/>
            </FieldLegend>
            <FieldDescription>
                <FormattedMessage id={"detection-rules.description"}/>
            </FieldDescription>

            {fields.length > 0 &&
                <ul className={"flex flex-col gap-2"}>
                    {fields.map((rule, index) =>
                        <Fragment key={rule.fieldKey}>
                            {index > 0 &&
                                <li
                                    className={"flex items-center gap-2 text-[0.625rem] font-medium text-muted-foreground uppercase before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border"}
                                >
                                    <FormattedMessage id={"detection-rules.or"}/>
                                </li>
                            }
                            <DetectionRuleRow
                                index={index}
                                onRemove={() => remove(index)}
                            />
                        </Fragment>
                    )}
                </ul>
            }

            <Button
                type="button"
                variant="outline"
                className={"self-start"}
                onClick={addRule}
            >
                <Plus/>
                <FormattedMessage id={"add-rule"}/>
            </Button>
        </FieldSet>
    );
};

export default DetectionRulesField;