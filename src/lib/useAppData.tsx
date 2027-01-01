import {createContext, type ReactNode, useCallback, useContext, useMemo, useState} from "react";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import type {Project} from "@data/project";
import filterProjects from "@lib/filterProjects";
import type {SecretItem} from "@data/items";

export type AppData = {
    projects: Project[];
    settings: Record<string, unknown>;
};

type AppDataUpdater = (current: AppData) => AppData;

export type ItemMatch = {
    project: Project;
    item: SecretItem;
};

type AppDataContextValue = {
    projectsAll: Project[];
    projectsSortedFiltered: Project[];
    findProject: (id: string) => Project | undefined;
    findItem: (id: string) => ItemMatch | undefined;
    isLoading: boolean;
    searchQuery: string;
    setSearchQuery: (searchQuery: string) => void;
    hiddenProjectIds: string[];
    setHiddenProjectIds: (projectIds: string[]) => void;
    updateData: (updater: AppDataUpdater) => Promise<AppData>;
};

export const storageKey = "peggir-pass-app-data";
const queryKey = ["peggir-pass-app-data"];

export const defaultData: AppData = {
    projects: [],
    settings: {},
};

const readAppData = async (): Promise<AppData> => {
    const result = await chrome.storage.local.get(storageKey);

    return (result[storageKey] as AppData | undefined) ?? defaultData;
};

const AppDataContext = createContext<AppDataContextValue | null>(null);

export function useAppData(): AppDataContextValue {
    const context = useContext(AppDataContext);

    if (!context) {
        throw new Error("useAppData must be used within AppDataProvider");
    }

    return context;
}

type Props = {
    children: ReactNode;
};

export const AppDataProvider = ({children}: Props) => {
    const queryClient = useQueryClient();
    const [searchQuery, setSearchQuery] = useState("");
    const [hiddenProjectIds, setHiddenProjectIds] = useState<string[]>([]);
    const {data, isPending: isLoading} = useQuery({
        queryKey,
        queryFn: readAppData,
        staleTime: "static",
    });
    const {mutateAsync: updateData} = useMutation({
        scope: {id: storageKey},
        mutationFn: async (updater: AppDataUpdater): Promise<AppData> => {
            const nextData = updater(await readAppData());
            await chrome.storage.local.set({[storageKey]: nextData});

            return nextData;
        },
        onSuccess: (nextData) => {
            queryClient.setQueryData(queryKey, nextData);
        },
    });
    const projectsAll = useMemo(() => data?.projects ?? [], [data]);
    const projectsSortedFiltered = useMemo(
        () => filterProjects(
            projectsAll.filter(({id}) => !hiddenProjectIds.includes(id)),
            searchQuery,
        ),
        [projectsAll, hiddenProjectIds, searchQuery],
    );
    const findProject = useCallback(
        (id: string): Project | undefined => projectsAll.find((project: Project) => project.id === id),
        [projectsAll],
    );
    const findItem = useCallback(
        (id: string): ItemMatch | undefined => projectsAll
            .flatMap((project) => project.items.map((item) => ({project, item})))
            .find(({item}) => item.id === id),
        [projectsAll],
    );

    return (
        <AppDataContext.Provider
            value={{
                projectsAll,
                projectsSortedFiltered,
                findProject,
                findItem,
                isLoading,
                searchQuery,
                setSearchQuery,
                hiddenProjectIds,
                setHiddenProjectIds,
                updateData,
            }}
        >
            {children}
        </AppDataContext.Provider>
    );
};