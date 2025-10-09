import React from "react";
import { createBrowserRouter } from "react-router";
import App from "../App";
import Root from "../Pages/Root/Root";
import ErrorPage from "../ErrorPages/ErrorPages";
import Home from "../Components/Home/Home";
// import Banner from "../Components/BannerSection/BannerSection";



export const router = createBrowserRouter([
    {
        path:"/",
        Component: Root,
        errorElement:<ErrorPage></ErrorPage>,
        children:[
            {
                index: true,
                loader:() => fetch("data.json"),
                path: "/",
                Component: Home
            }
        ]
    }
])