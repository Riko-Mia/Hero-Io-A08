import React from "react";
import { createBrowserRouter } from "react-router";
import App from "../App";
import Root from "../Pages/Root/Root";
import ErrorPage from "../ErrorPages/ErrorPages";
import Home from "../Components/Home/Home";
import Apps from "../Components/Apps/Apps";
import AppDetails from "../Components/Apps/AppsDetails/AppDetails";
import NoAppFound from "../ErrorPages/NoAppFound";
import Installation from "../Components/Apps/Installation";
// import ShowAllApps from "../Components/Card/ShowAllApps";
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
                Component: Home,
                errorElement:<ErrorPage></ErrorPage>
            },
            {
                path:"/apps",
                loader:() => fetch("data.json"),
                Component: Apps,
                errorElement:<ErrorPage></ErrorPage>
            },
            {
                path:"/installation",
                loader:() => fetch("data.json"),
                Component: Installation
            },
            {
                loader:() => fetch("data.json"),
                path:'/apps/appDetails/:id',
                Component: AppDetails,
                errorElement:<NoAppFound></NoAppFound>
            }
        ]
    }
])