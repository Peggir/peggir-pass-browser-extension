import {type ChangeEvent, useId, useRef} from "react";
import {useFormContext, useWatch} from "react-hook-form";
import {ImageIcon, Upload} from "lucide-react";
import isSvg from "@lib/isSvg";
import {Button} from "@ui/button";
import {Field, FieldError, FieldLabel} from "@ui/field";
import {ProjectFormValues} from "@data/project";
import {FormattedMessage, useIntl} from "react-intl";

const maxSvgBytes = 100 * 1024; // = 100 KB

const ProjectIconField = () => {
    const intl = useIntl();
    const uploaderId = useId();
    const {control, setError, setValue, formState: {errors}} = useFormContext<ProjectFormValues>();
    const iconSvg = useWatch({control, name: "iconSvg"});
    const fileRef = useRef<HTMLInputElement>(null);
    const setIcon = (value: string | null) =>
        setValue("iconSvg", value, {shouldDirty: true, shouldValidate: true});
    const selectIcon = async (event: ChangeEvent<HTMLInputElement>) => {
        const input = event.target;
        const file = input.files?.[0];

        if (!file) {
            return;
        }

        const content = file.size <= maxSvgBytes
            ? await file.text()
            : null;
        input.value = "";

        if (content === null) {
            setError("iconSvg", {message: intl.formatMessage({id: "svg-file-too-large"})});
        } else if (!isSvg(content)) {
            setError("iconSvg", {message: intl.formatMessage({id: "invalid-svg-file"})});
        } else {
            setIcon(content);
        }
    };

    return (
        <Field data-invalid={!!errors.iconSvg}>
            <FieldLabel htmlFor={uploaderId}>
                <FormattedMessage id={"icon-optional"}/>
            </FieldLabel>

            <div className={"flex items-center gap-3"}>
                <div
                    className={"flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-muted text-muted-foreground"}
                >
                    {
                        iconSvg
                            ? (
                                <img
                                    className={"size-full object-contain p-1.5"}
                                    src={`data:image/svg+xml,${encodeURIComponent(iconSvg)}`}
                                    alt={intl.formatMessage({id: "icon-preview"})}
                                />
                            )
                            : <ImageIcon size={18}/>
                    }
                </div>

                <input
                    ref={fileRef}
                    id={uploaderId}
                    type="file"
                    accept=".svg,image/svg+xml"
                    hidden
                    onChange={(event) => void selectIcon(event)}
                />

                <Button
                    type="button"
                    variant="outline"
                    onClick={() => fileRef.current?.click()}
                >
                    <Upload/>
                    <FormattedMessage id={iconSvg ? "replace-svg" : "choose-svg"}/>
                </Button>

                {
                    iconSvg &&
                    <Button
                        type="button"
                        variant="destructive"
                        onClick={() => setIcon(null)}
                    >
                        <FormattedMessage id={"remove"}/>
                    </Button>
                }
            </div>

            <FieldError errors={[errors.iconSvg]}/>
        </Field>
    );
};

export default ProjectIconField;