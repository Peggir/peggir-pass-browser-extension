import type {ReactNode} from "react";
import {Trash2Icon} from "lucide-react";
import {FormattedMessage} from "react-intl";
import {useMutation} from "@tanstack/react-query";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@ui/alert-dialog";
import {FieldError} from "@ui/field";

type Props = {
    show: boolean;
    setShow: (show: boolean) => void;
    title: ReactNode;
    description: ReactNode;
    onDelete: () => Promise<void>;
};

const DeleteModal = ({show, setShow, title, description, onDelete}: Props) => {
    const {mutate, reset, isPending, isError} = useMutation({
        mutationFn: onDelete,
        onSuccess: () => setShow(false),
    });

    return (
        <AlertDialog
            open={show}
            onOpenChange={(open) => {
                reset();
                setShow(open);
            }}
        >
            <AlertDialogContent size={"sm"}>
                <AlertDialogHeader>
                    <AlertDialogTitle className={"wrap-anywhere"}>
                        {title}
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                        {description}
                    </AlertDialogDescription>
                </AlertDialogHeader>

                {isError &&
                    <FieldError>
                        <FormattedMessage id={"cannot-delete"}/>
                    </FieldError>
                }

                <AlertDialogFooter>
                    <AlertDialogCancel>
                        <FormattedMessage id={"cancel"}/>
                    </AlertDialogCancel>
                    <AlertDialogAction
                        variant={"destructive"}
                        disabled={isPending}
                        onClick={() => mutate()}
                    >
                        <Trash2Icon/>
                        <FormattedMessage id={"delete"}/>
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};

export default DeleteModal;