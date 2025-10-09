/* eslint-disable no-irregular-whitespace */
import React from "react";
import Card from "./Card";
import { Link } from "react-router";



const HomeCardView = ({data}) =>{
    const dataSlice = data.slice(0,8)
    // console.log(dataSlice)

    return(
        <>
            <div className=" mx-[80px] text-center grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
                {
                    dataSlice.map((singleApp)=><Card singleApp={singleApp} key={singleApp.id}></Card>)
                    
                }
            </div>
            <div className='navbar-end m-[60px]'><Link to="/apps"  className="btn bg-linear-to-r from-[#632EE3] to-[#9F62F2] px-20 text-white">Show All</Link></div>
        </>
    )
}


export default HomeCardView