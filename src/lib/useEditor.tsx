import {createContext, type ReactNode, useCallback, useContext, useState} from "react";
import DeleteItemModal from "@components/widgets/delete/item/DeleteItemModal";
import DeleteProjectModal from "@components/widgets/delete/project/DeleteProjectModal";
import EditItemModal from "@components/widgets/edit/item/EditItemModal";
import EditProjectModal from "@components/widgets/edit/project/EditProjectModal";
import ImportModal from "@components/widgets/import/ImportModal";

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
    onDelete?: (projectId: string) => void,
};

export type EditItemModalProps = EditItemState & WithSetShow;

export type DeleteModalProps = EditState & WithSetShow;

export type ImportModalProps = Pick<EditState, "show"> & WithSetShow;

type ShowEditProjectFn = (id: string | null) => void;

type ShowEditItemFn = (id: string | null, projectId?: string) => void;

type ShowDeleteFn = (id: string) => void;

type EditorContextValue = {
    showEditProject: ShowEditProjectFn,
    showEditItem: ShowEditItemFn,
    showDeleteProject: ShowDeleteFn,
    showDeleteItem: ShowDeleteFn,
    showImport: () => void,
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
    const [showImportModal, setShowImportModal] = useState(false);
    const showImport = useCallback(() => setShowImportModal(true), []);
    const [editProjectModalConfig, setEditProjectModalConfig] = useState<EditState>({show: false, id: null});
    const [editItemModalConfig, setEditItemModalConfig] = useState<EditItemState>({
        show: false,
        id: null,
        projectId: null,
    });
    const [deleteProjectModalConfig, setDeleteProjectModalConfig] = useState<EditState>({show: false, id: null});
    const [deleteItemModalConfig, setDeleteItemModalConfig] = useState<EditState>({show: false, id: null});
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
    const showDeleteProject: ShowDeleteFn = useCallback(
        (id) => {
            setEditProjectModalConfig(prev => ({...prev, show: false}));
            setDeleteProjectModalConfig({show: true, id});
        },
        [],
    );
    const showDeleteItem: ShowDeleteFn = useCallback(
        (id) => setDeleteItemModalConfig({show: true, id}),
        [],
    );

    return (
        <EditorContext.Provider
            value={{
                showEditProject,
                showEditItem,
                showDeleteProject,
                showDeleteItem,
                showImport,
            }}
        >
            {children}

            <EditProjectModal
                {...editProjectModalConfig}
                setShow={(show: boolean) => setEditProjectModalConfig(prev => ({...prev, show}))}
                onDelete={showDeleteProject}
            />

            <EditItemModal
                {...editItemModalConfig}
                setShow={(show: boolean) => setEditItemModalConfig(prev => ({...prev, show}))}
            />

            <DeleteProjectModal
                {...deleteProjectModalConfig}
                setShow={(show: boolean) => setDeleteProjectModalConfig(prev => ({...prev, show}))}
            />

            <DeleteItemModal
                {...deleteItemModalConfig}
                setShow={(show: boolean) => setDeleteItemModalConfig(prev => ({...prev, show}))}
            />

            <ImportModal
                show={showImportModal}
                setShow={setShowImportModal}
            />
        </EditorContext.Provider>
    );
};