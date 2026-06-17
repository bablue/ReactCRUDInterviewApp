import type { RouteObject } from "react-router";

import { AdminUsersPage } from "../features/admin/routes/AdminUsersPage";
import { DashboardPage } from "../features/dashboard/routes/DashboardPage";
import { CreateRequestPage } from "../features/requests/routes/CreateRequestPage";
import { RequestDetailsPage } from "../features/requests/routes/RequestDetailsPage";
import { RequestsPage } from "../features/requests/routes/RequestsPage";
import { AppLayout } from "../layouts/AppLayout";

export const appRoutes: RouteObject[] = [
  {
    element: <AppLayout />,
    children: [
      {
        path: "/dashboard",
        element: <DashboardPage />,
      },
      {
        path: "/requests",
        element: <RequestsPage />,
      },
      {
        path: "/requests/new",
        element: <CreateRequestPage />,
      },
      {
        path: "/requests/:requestId",
        element: <RequestDetailsPage />,
      },
      {
        path: "/admin/users",
        element: <AdminUsersPage />,
      },
    ],
  },
];