import type { RouteObject } from "react-router";
import { AuthLayout } from "./../layouts/AuthLayout";
import {  LoginPage } from "./../features/auth/routes/LoginPage";


export const authRoutes:RouteObject[]=[
    {
        element:<AuthLayout/>,
        children:[
            {
                path:'/login',
                element:<LoginPage/>
            }
        ]
    }
]