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
import TeamsManagementEdit from "../Pages/TeamsManagementEdit";
import TeamManagementAddMember from "../Pages/TeamManagementAddMember";
import EditProfile from "../Pages/EditProfile";
import ChangePassword from "../Pages/ChangePassword";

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
          {
        path: "/teams-management",
        element: <TeamsManagement />,
      },
        ],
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
      {
        path: "/team-edit/:id",
        element: <TeamsManagementEdit />,
      },
      {
        path: "/team-add/:id",
        element: <TeamManagementAddMember />,
      },
      {
        path: "/profile-edit",
        element: <EditProfile />,
      },
      {
        path: "/change-password",
        element: <ChangePassword />,
      },
   
    ],
  },
]);
export default router;
