
import type React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { panelRouter } from "./panel";
import authRouter from "./auth";
import { useAuth } from "../hook/useAuth";

const Router: React.FC = () => {
    const { data, isLoading } = useAuth();

    if (isLoading) {
        return <div>Loading...</div>;
    }

    const isAuthenticated = !!data;

    const router = isAuthenticated
        ? createBrowserRouter(panelRouter)
        : createBrowserRouter(authRouter);

    return <RouterProvider router={router} key={+isAuthenticated} />;
};

export default Router;