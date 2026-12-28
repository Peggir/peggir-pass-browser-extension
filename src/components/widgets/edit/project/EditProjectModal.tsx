import {useAppData} from "@lib/useAppData";
import type {EditProjectModalProps} from "@lib/useEditor";
import {Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle,} from "@ui/dialog";
import ProjectForm from "./ProjectForm";
import {Project} from "@data/project";
import {FormattedMessage} from "react-intl";

const EditProjectModal = ({show, setShow, id, onSaved, onDelete}: EditProjectModalProps) => {
    const {findProject} = useAppData();
    const project: Project | undefined = id !== null ? findProject(id) : undefined;

    return (
        <Dialog
            open={show}
            onOpenChange={(open) => setShow(open)}
            disablePointerDismissal
        >
            <DialogContent className={"flex max-h-[calc(100%-2rem)] flex-col sm:max-w-lg"}>
                <DialogHeader>
                    <DialogTitle>
                        <FormattedMessage
                            id={project ? "edit-project" : "create-project"}
                        />
                    </DialogTitle>
                    <DialogDescription>
                        <FormattedMessage id={"project.description"}/>
                    </DialogDescription>
                </DialogHeader>

                <ProjectForm
                    project={project}
                    onDelete={onDelete}
                    onSaved={(projectId) => {
                        setShow(false);
                        onSaved?.(projectId);
                    }}
                />
            </DialogContent>
        </Dialog>
    );
};

export default EditProjectModal;