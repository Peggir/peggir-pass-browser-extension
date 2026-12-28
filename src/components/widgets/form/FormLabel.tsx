import {FieldLabel} from "@ui/field";
import {ReactNode} from "react";
import {Label} from "@/components/ui/label"


type Props = React.ComponentProps<typeof Label> & {
    tip?: string | ReactNode,
};

const FormLabel = ({tip, children, ...labelProps}: Props) => {
    return (
        <div className={"w-full flex flex-row items-end justify-between gap-4"}>
            <FieldLabel {...labelProps}>
                {children}
            </FieldLabel>

            {
                tip &&
                <div className={"text-muted-foreground"}>
                    {tip}
                </div>
            }
        </div>
    );
};

export default FormLabel;