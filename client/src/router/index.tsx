
import type React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { panelRouter } from "./panel";
import authRouter from "./auth";
import { useAuth } from "../hook/useAuth";

const Router: React.FC = () => {
    const isAuth = useAuth()
    const router = isAuth
        ? createBrowserRouter(panelRouter)
        : createBrowserRouter(authRouter);

    return <RouterProvider router={router} />;
};

export default Router;
