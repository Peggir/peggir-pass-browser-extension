import {FormattedMessage} from "react-intl";
import {useNavigate} from "react-router";
import {useAppData} from "@lib/useAppData";
import type {DeleteModalProps} from "@lib/useEditor";
import useLastDefined from "@lib/useLastDefined";
import DeleteModal from "../DeleteModal";

const DeleteProjectModal = ({show, setShow, id}: DeleteModalProps) => {
    const navigate = useNavigate();
    const {findProject, updateData} = useAppData();
    const project = id !== null ? findProject(id) : undefined;
    const projectName = useLastDefined(project?.name);
    const itemCount = useLastDefined(project?.items.length);
    const deleteProject = async () => {
        await updateData((current) => ({
            ...current,
            projects: current.projects.filter((existing) => existing.id !== id),
        }));

        void navigate("/");
    };

    return (
        <DeleteModal
            show={show}
            setShow={setShow}
            title={
                <FormattedMessage
                    id={"delete-project.title"}
                    values={{name: projectName}}
                />
            }
            description={
                <FormattedMessage
                    id={"delete-project.description"}
                    values={{itemCount: itemCount ?? 0}}
                />
            }
            onDelete={deleteProject}
        />
    );
};

export default DeleteProjectModal;