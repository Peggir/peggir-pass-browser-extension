import {FormattedMessage} from "react-intl";
import {twJoin} from "tailwind-merge";
import {useAppData} from "@lib/useAppData";
import type {EditItemModalProps} from "@lib/useEditor";
import {Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle} from "@ui/dialog";
import ItemForm from "./ItemForm";

const EditItemModal = ({show, setShow, id, projectId}: EditItemModalProps) => {
    const {findItem} = useAppData();
    const match = id !== null ? findItem(id) : undefined;

    return (
        <Dialog
            open={show}
            onOpenChange={(open) => setShow(open)}
            disablePointerDismissal
        >
            <DialogContent
                className={twJoin(
                    "flex max-h-[calc(100%-2rem)] flex-col sm:max-w-lg",
                    "data-nested-dialog-open:after:absolute data-nested-dialog-open:after:inset-0 data-nested-dialog-open:after:rounded-xl data-nested-dialog-open:after:bg-black/60",
                )}
            >
                <DialogHeader>
                    <DialogTitle>
                        <FormattedMessage id={match ? "edit-item" : "new-item"}/>
                    </DialogTitle>
                    <DialogDescription>
                        <FormattedMessage id={"item.description"}/>
                    </DialogDescription>
                </DialogHeader>

                <ItemForm
                    item={match?.item}
                    projectId={match?.project.id ?? projectId}
                    onSaved={() => setShow(false)}
                />
            </DialogContent>
        </Dialog>
    );
};

export default EditItemModal;