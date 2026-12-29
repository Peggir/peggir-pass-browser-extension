import {useEffect, useRef, useState} from "react";
import type {SecretItem} from "@data/items";
import type {Project} from "@data/project";
import type {MeasuredField} from "@lib/inline/measureField";
import InlineButton from "@components/widgets/inline/InlineButton";
import InlineMenu from "@components/widgets/inline/InlineMenu";

type Props = {
    projects: Project[],
    fields: MeasuredField[],
    onFill: (item: SecretItem) => void,
    onOpenDetails: (item: SecretItem) => void,
};

const InlineAutofill = ({projects, fields, onFill, onOpenDetails}: Props) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [openInput, setOpenInput] = useState<HTMLInputElement | null>(null);
    const openField = fields.find(({input}) => input === openInput);
    const isOpen = openField !== undefined;

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const closeOutside = (event: PointerEvent) => {
            const root = containerRef.current?.getRootNode();

            if (root instanceof ShadowRoot && event.target !== root.host) {
                setOpenInput(null);
            }
        };

        document.addEventListener("pointerdown", closeOutside, true);
        return () => document.removeEventListener("pointerdown", closeOutside, true);
    }, [isOpen]);

    const close = () => {
        setOpenInput(null);
        openInput?.focus();
    };

    return (
        <div
            ref={containerRef}
            className={"font-sans text-sm text-foreground"}
        >
            {fields.map((field, index) =>
                <InlineButton
                    key={index}
                    position={field.button}
                    isOpen={field === openField}
                    onClick={() => setOpenInput(field === openField ? null : field.input)}
                />
            )}

            {
                openField &&
                <InlineMenu
                    projects={projects}
                    fieldRect={openField.rect}
                    onClose={close}
                    onSelect={(item) => {
                        onFill(item);
                        close();
                    }}
                    onOpenDetails={(item) => {
                        close();
                        onOpenDetails(item);
                    }}
                />
            }
        </div>
    );
};

export default InlineAutofill;