import {type ChangeEvent, useMemo, useRef} from "react";
import {useMutation} from "@tanstack/react-query";
import {FileJsonIcon} from "lucide-react";
import {FormattedMessage} from "react-intl";
import mergeProjects from "@lib/importExport/mergeProjects";
import readImportFile from "@lib/importExport/readImportFile";
import {useAppData} from "@lib/useAppData";
import {Button} from "@ui/button";
import {DialogClose, DialogFooter} from "@ui/dialog";
import {FieldError} from "@ui/field";
import ImportSummary from "./ImportSummary";

type Props = {
    onImported: () => void;
};

const ImportForm = ({onImported}: Props) => {
    const fileRef = useRef<HTMLInputElement>(null);
    const {projectsAll, updateData} = useAppData();
    const {mutate: readFile, data: incoming, variables: file, isError: isInvalidFile} = useMutation({
        mutationFn: readImportFile,
    });
    const {mutate: save, isPending: isSaving, isError: isSaveError} = useMutation({
        mutationFn: updateData,
        onSuccess: onImported,
    });
    const preview = useMemo(
        () => incoming && mergeProjects(projectsAll, incoming),
        [projectsAll, incoming],
    );
    const selectFile = (event: ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files?.[0];
        if (selectedFile) {
            readFile(selectedFile);
        }

        event.target.value = "";
    };
    const importProjects = () => {
        if (incoming) {
            save((current) => ({
                ...current,
                projects: mergeProjects(current.projects, incoming).projects,
            }));
        }
    };

    return (
        <>
            <input
                ref={fileRef}
                type="file"
                accept="application/json,.json"
                hidden
                onChange={selectFile}
            />

            <Button
                variant={"outline"}
                className={"h-10 w-full min-w-0"}
                onClick={() => fileRef.current?.click()}
            >
                <FileJsonIcon/>
                <span className={"truncate"}>
                    {file?.name ?? <FormattedMessage id={"import.choose-file"}/>}
                </span>
            </Button>

            {
                preview &&
                <ImportSummary result={preview}/>
            }

            {
                isInvalidFile &&
                <FieldError>
                    <FormattedMessage id={"import.invalid-file"}/>
                </FieldError>
            }

            {
                isSaveError &&
                <FieldError>
                    <FormattedMessage id={"import.cannot-save"}/>
                </FieldError>
            }

            <DialogFooter>
                <DialogClose
                    render={<Button variant="outline"/>}
                >
                    <FormattedMessage id={"cancel"}/>
                </DialogClose>

                <Button
                    disabled={!preview?.hasChanges || isSaving}
                    onClick={importProjects}
                >
                    <FormattedMessage id={"import"}/>
                </Button>
            </DialogFooter>
        </>
    );
};

export default ImportForm;