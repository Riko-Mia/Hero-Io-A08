import React from "react";
import { createBrowserRouter } from "react-router";
import App from "../App";
import Root from "../Pages/Root/Root";
import ErrorPage from "../ErrorPages/ErrorPages";
import Home from "../Home/Home";



export const router = createBrowserRouter([
    {
        path:"/",
        Component: Root,
        errorElement:<ErrorPage></ErrorPage>,
        children:[
            {
                index: true,
                path: "/",
                Component: Home
            }
        ]
    }
])