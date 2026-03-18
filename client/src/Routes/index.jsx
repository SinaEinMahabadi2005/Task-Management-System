import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout";
import Home from "../Pages/Home";
import PublicLayout from "../Layout/Public";
import Auth from "../Pages/Auth";
import PrivateLayout from "../Layout/Private";
import Profile from "../Pages/Profile";
import TeamsManagement from "../Pages/TeamsManagement";
import TeamDetails from "../Pages/TeamDetails";
import TasksManagement from "../Pages/TasksManagement";
import TaskDetails from "../Pages/TaskDetails";
import TeamsManagementCreate from "../Pages/TeamsManagementCreate";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        element: <PublicLayout />,
        children: [
          {
            path: "/auth",
            element: <Auth />,
          },
        ],
      },
      {
        element: <PrivateLayout />,
        children: [
          {
            path: "/profile",
            element: <Profile />,
          },
         
        ],
      },
      {
        path: "/teams-management",
        element: <TeamsManagement />,
      },
      {
        path: "/team-details/:id",
        element: <TeamDetails />,
      },
      {
        path: "/tasks-management",
        element: <TasksManagement />,
      },
      {
        path: "/task-details/:id",
        element: <TaskDetails />,
      },
      {
        path: "/team-create",
        element: <TeamsManagementCreate />,
      },
   
    ],
  },
]);
export default router;
