import {FormattedMessage} from "react-intl";
import {useNavigate} from "react-router";
import {useAppData} from "@lib/useAppData";
import type {DeleteModalProps} from "@lib/useEditor";
import useLastDefined from "@lib/useLastDefined";
import DeleteModal from "../DeleteModal";

const DeleteItemModal = ({show, setShow, id}: DeleteModalProps) => {
    const navigate = useNavigate();
    const {findItem, updateData} = useAppData();
    const match = id !== null ? findItem(id) : undefined;
    const itemName = useLastDefined(match?.item.name);
    const projectName = useLastDefined(match?.project.name);

    const deleteItem = async () => {
        await updateData((current) => ({
            ...current,
            projects: current.projects.map((project) => ({
                ...project,
                items: project.items.filter((item) => item.id !== id),
            })),
        }));

        void navigate("/");
    };

    return (
        <DeleteModal
            show={show}
            setShow={setShow}
            title={
                <FormattedMessage
                    id={"delete-item.title"}
                    values={{name: itemName}}
                />
            }
            description={
                <FormattedMessage
                    id={"delete-item.description"}
                    values={{project: projectName}}
                />
            }
            onDelete={deleteItem}
        />
    );
};

export default DeleteItemModal;