import {createHashRouter} from "react-router";
import {RouterProvider} from "react-router/dom";
import messages from "@/locales/en";
import {IntlProvider} from "react-intl";
import AboutPage from "@components/pages/about/AboutPage";
import {ThemeProvider} from "@lib/useTheme";
import {AppDataProvider} from "@lib/useAppData";
import ManagerLayout from "@components/widgets/layout/ManagerLayout";
import Home from "@components/pages/manager/Home";
import ItemDetails from "@components/pages/manager/ItemDetails";
import EditProject from "@components/pages/manager/EditProject";
import EditItem from "@components/pages/manager/EditItem";
import {TooltipProvider} from "@ui/tooltip";
import {QueryClientProvider} from "@tanstack/react-query";
import queryClient from "@lib/queryClient";
import {EditorProvider} from "@lib/useEditor";

const router = createHashRouter([
    {
        element: <ManagerLayout/>,
        children: [
            {
                index: true,
                element: <Home/>,
            },
            {
                path: "item/:itemId",
                children: [
                    {
                        index: true,
                        element: <ItemDetails/>,
                    },
                    {
                        path: "edit",
                        element: <EditItem/>,
                    },
                ],
            },
            {
                path: "project",
                element: <EditProject/>,
            }
        ],
    },
    {
        path: "about",
        element: <AboutPage/>,
    },
]);

const App = () => (
    <IntlProvider
        locale="en"
        messages={messages}
    >
        <QueryClientProvider client={queryClient}>
            <ThemeProvider>
                <TooltipProvider>
                    <AppDataProvider>
                        <EditorProvider>
                            <RouterProvider router={router}/>
                        </EditorProvider>
                    </AppDataProvider>
                </TooltipProvider>
            </ThemeProvider>
        </QueryClientProvider>
    </IntlProvider>
);

export default App;