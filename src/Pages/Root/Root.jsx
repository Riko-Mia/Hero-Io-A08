import React from "react";
import NavBar from "../../Components/NavBar/Navbars";
import { Outlet } from "react-router";
import Footer from "../../Components/Footer/Footer";

const Root =()=>{

    return (
        <div className="max-w-[1600px] m-auto">
            <NavBar></NavBar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    )
}


export default Root