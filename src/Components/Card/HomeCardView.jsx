/* eslint-disable no-irregular-whitespace */
import React from "react";
import Card from "./Card";



const HomeCardView = ({data}) =>{
console.log(data)
    return(
        <div className=" text-center ">
            
            {
                data.map((singleApp)=><Card singleApp={singleApp} key={singleApp.id}></Card>)
            }
        </div>
    )
}


export default HomeCardView