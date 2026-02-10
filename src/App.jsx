import "./App.css";
import Leads from "./pages/Leads";
import Courses from "./pages/Courses";
import Settings from "./pages/Settings";
import { createBrowserRouter } from "react-router-dom";
import Root from "./Root";
import { RouterProvider } from "react-router";
import ErrorPage from "./pages/ErrorPage";
import LeadsDetail from "./pages/LeadsDetail";
import Registration from "./pages/Registration";
import Login from "./pages/Login";
import CoursesDetail from "./pages/CoursesDetail";
import ProfileDetail from "./pages/ProfileDetail";

function App() {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <Root />,
            errorElement: <ErrorPage />,
            children: [
                { path: "/leads", element: <Leads /> },
                { path: "/registration", element: <Registration /> },
                { path: "/login", element: <Login /> },
                { path: "/leads/:id", element: <LeadsDetail /> },
                { path: "/courses", element: <Courses /> },
                { path: "/courses/:id", element: <CoursesDetail /> },
                { path: "/settings", element: <Settings /> },
                { path: "/profile", element: <ProfileDetail /> },
            ],
        },
    ]);

    return <RouterProvider router={router}></RouterProvider>;
}

export default App;
