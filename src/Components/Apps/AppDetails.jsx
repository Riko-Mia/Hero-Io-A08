/* eslint-disable no-irregular-whitespace */
import React from "react";
import { useLoaderData, useParams } from "react-router";

const AppDetails = () =>{

    const {id} = useParams()
    const appId = parseInt(id)
    const data = useLoaderData()
    // console.log(data)
    const singleApp = data.find(app => app.id === appId)
    console.log(singleApp)

    return(
        <div className="w-full pt-[60px] bg-linear-to-r from-[#632EE3] to-[#9F62F2] min-h-[410px] m-auto text-center">
           <h1>hello app details {data.length}</h1>
        </div>
    )
}


export default AppDetails