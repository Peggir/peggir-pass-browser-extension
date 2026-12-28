import {createContext, type ReactNode, useCallback, useContext, useState} from "react";
import EditProjectModal from "@components/widgets/edit/project/EditProjectModal";

export type EditItemState = {
    show: boolean,
    id: string | null,
};

export type EditModalProps = EditItemState & {
    setShow: (show: boolean) => void,
};

type ModalFn = (id: string | null) => void;

type EditorContextValue = {
    showEditProject: ModalFn,
};

const EditorContext = createContext<EditorContextValue | null>(null);

export function useEditor(): EditorContextValue {
    const context = useContext(EditorContext);

    if (!context) {
        throw new Error("useEditor must be used within AppDataProvider");
    }

    return context;
}

type Props = {
    children: ReactNode;
};

export const EditorProvider = ({children}: Props) => {
    const [editProjectModalConfig, setEditProjectModalConfig] = useState<EditItemState>({show: false, id: null,});
    const showEditProject: ModalFn = useCallback(
        (id: string | null) => setEditProjectModalConfig({show: true, id}),
        [setEditProjectModalConfig],
    );
    // Edit item
    // Delete project
    // Delete item


    return (
        <EditorContext.Provider
            value={{
                showEditProject,
            }}
        >
            {children}

            <EditProjectModal
                {...editProjectModalConfig}
                setShow={(show: boolean) => setEditProjectModalConfig(prev => ({...prev, show,}))}
            />
        </EditorContext.Provider>
    );
};