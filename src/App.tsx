import { 
    Refine,
    GitHubBanner, 
    WelcomePage,
    Authenticated, 
} from '@refinedev/core';
import { DevtoolsPanel, DevtoolsProvider } from "@refinedev/devtools";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";


import { BrowserRouter, Route, Routes, Outlet } from "react-router";
import routerProvider, { NavigateToResource, CatchAllNavigate, UnsavedChangesNotifier, DocumentTitleHandler } from "@refinedev/react-router";
import { dataProvider } from "./providers/data";
import { Layout } from "./components/refine-ui/layout/layout";
import { Header } from "./components/refine-ui/layout/header";
import { useNotificationProvider } from "./components/refine-ui/notification/use-notification-provider";
import { Toaster } from "./components/refine-ui/notification/toaster";
import { ThemeProvider } from "./components/refine-ui/theme/theme-provider";
import './App.css'
import Dashboard from "@/pages/dashboard.tsx";
import SubjectsList from "@/pages/subjects/Subjects.tsx";
import {BookOpenIcon, Home} from "lucide-react";
import SubjectsCreate from "@/pages/subjects/create.tsx";





function App() {
    

    
    
    return (
        <BrowserRouter>
        <RefineKbarProvider>
            <ThemeProvider>
            <DevtoolsProvider
            >
                <Refine dataProvider={dataProvider}
notificationProvider={useNotificationProvider()}
routerProvider={routerProvider} 
                    options={{
                        syncWithLocation: true,
                        warnWhenUnsavedChanges: true,
                            projectId: "Uqc3VL-U9BOwN-o0rkJ1",
                        
                    }}
                        resources={[
                            {
                                name:"dashboard",
                                list:"/",
                                meta:{label:"Home",icon:<Home/>}
                            },{
                                name:"students",
                                list:"/subjects",
                                create:"/subjects/create",
                                meta:{label:"subjects",icon:<BookOpenIcon/>}
                            },
                        ]}
                >


                        <Routes>
                            <Route element={
                                <Layout>
                                <Outlet/>
                            </Layout>
                            }>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="subjects" >
                                <Route index element={<SubjectsList />}/>
                                <Route path="create" element={<SubjectsCreate />}/>
                            </Route>
                            </Route>
                        </Routes>
                    <Toaster />
                    <RefineKbar />
                    <UnsavedChangesNotifier />
                    <DocumentTitleHandler />
                </Refine>
            <DevtoolsPanel />
            </DevtoolsProvider>
            </ThemeProvider>
        </RefineKbarProvider>
        </BrowserRouter>
      );
};

export default App;
