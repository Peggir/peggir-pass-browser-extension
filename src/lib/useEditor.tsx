import {createContext, type ReactNode, useCallback, useContext, useState} from "react";
import EditItemModal from "@components/widgets/edit/item/EditItemModal";
import EditProjectModal from "@components/widgets/edit/project/EditProjectModal";

type EditState = {
    show: boolean,
    id: string | null,
};

type EditItemState = EditState & {
    projectId: string | null,
};

type WithSetShow = {
    setShow: (show: boolean) => void,
};

export type EditProjectModalProps = EditState & WithSetShow & {
    onSaved?: (projectId: string) => void,
};

export type EditItemModalProps = EditItemState & WithSetShow;

type ShowEditProjectFn = (id: string | null) => void;

type ShowEditItemFn = (id: string | null, projectId?: string) => void;

type EditorContextValue = {
    showEditProject: ShowEditProjectFn,
    showEditItem: ShowEditItemFn,
};

const EditorContext = createContext<EditorContextValue | null>(null);

export function useEditor(): EditorContextValue {
    const context = useContext(EditorContext);

    if (!context) {
        throw new Error("useEditor must be used within EditorProvider");
    }

    return context;
}

type Props = {
    children: ReactNode;
};

export const EditorProvider = ({children}: Props) => {
    const [editProjectModalConfig, setEditProjectModalConfig] = useState<EditState>({show: false, id: null});
    const [editItemModalConfig, setEditItemModalConfig] = useState<EditItemState>({
        show: false,
        id: null,
        projectId: null,
    });
    const showEditProject: ShowEditProjectFn = useCallback(
        (id) => setEditProjectModalConfig({show: true, id}),
        [],
    );
    const showEditItem: ShowEditItemFn = useCallback(
        (id, projectId) => setEditItemModalConfig({
            show: true,
            id,
            projectId: projectId ?? null,
        }),
        [],
    );
    // Delete project
    // Delete item

    return (
        <EditorContext.Provider
            value={{
                showEditProject,
                showEditItem,
            }}
        >
            {children}

            <EditProjectModal
                {...editProjectModalConfig}
                setShow={(show: boolean) => setEditProjectModalConfig(prev => ({...prev, show}))}
            />

            <EditItemModal
                {...editItemModalConfig}
                setShow={(show: boolean) => setEditItemModalConfig(prev => ({...prev, show}))}
            />
        </EditorContext.Provider>
    );
};