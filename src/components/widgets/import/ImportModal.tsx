import {FormattedMessage} from "react-intl";
import type {ImportModalProps} from "@lib/useEditor";
import {Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle} from "@ui/dialog";
import ImportForm from "./ImportForm";

const ImportModal = ({show, setShow}: ImportModalProps) => {
    return (
        <Dialog
            open={show}
            onOpenChange={(open) => setShow(open)}
            disablePointerDismissal
        >
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        <FormattedMessage id={"import"}/>
                    </DialogTitle>
                    <DialogDescription>
                        <FormattedMessage id={"import.description"}/>
                    </DialogDescription>
                </DialogHeader>

                <ImportForm onImported={() => setShow(false)}/>
            </DialogContent>
        </Dialog>
    );
};

export default ImportModal;