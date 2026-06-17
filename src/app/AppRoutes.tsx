import { createBrowserRouter, Navigate } from "react-router"
import { authRoutes } from "../routes/authRoutes"
import ProtectedRoute from "../shared/components/ProtectedRoute/ProtectedRoute"
import { appRoutes } from "../routes/appRoutes"
import { PageNotFound } from "../shared/components/PageNotFound/PageNotFound"
import { RouterProvider } from "react-router/dom"


const router = createBrowserRouter([
    {
        path: '/',
        element: <Navigate to={'/dashboard'} replace />
    },
    ...authRoutes,
    {
        element: <ProtectedRoute />,
        children: appRoutes
    },
    {
        path: '*',
        element: <PageNotFound />
    }
])
export function AppRoutes() {
    return <RouterProvider router={router}/>
}
