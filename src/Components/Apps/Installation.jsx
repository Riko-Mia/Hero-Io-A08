/* eslint-disable no-irregular-whitespace */
import React from "react";
import LocalStorageDis from "./localStroge/localStorageDis";
import { useLoaderData } from "react-router";

const Installation = () =>{
const data = useLoaderData()
    return(
        <>
        
            <LocalStorageDis data={data}></LocalStorageDis>
        </>
    )
}


export default Installation