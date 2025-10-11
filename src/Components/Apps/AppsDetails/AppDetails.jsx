/* eslint-disable no-irregular-whitespace */
import React, { useState } from "react";
import { useLoaderData, useParams } from "react-router";
import downImg from '../../../assets/icon-downloads.png'
import ratingImg from '../../../assets/icon-ratings.png'
import reviewImg from '../../../assets/icon-review.png';
import { toast } from "react-toastify";
import addToStoreDb from "../getStoreApp";
// import Example from "./RatingChart";
// import RatingChart from "./RatingChart";




const AppDetails = () =>{
    const [download, setDownload] = useState(true)

    const {id} = useParams()
    const appId = parseInt(id)
    const data = useLoaderData()
    // console.log(data)
    const singleApp = data.find(app => app.id === appId)
    // console.log(singleApp)
    const {downloads, ratingAvg, reviews, description, descriptionTwo, companyName, title}=singleApp

    const handleInstall = (id)=>{
        toast.success('installing...')
        // console.log(id, "================================")
        if(download){
            setDownload(true)
        } else{
            setDownload(false)

        }


        addToStoreDb(id)
        // addToStoreDb
        
    }





    return(
        // <div className="w-full pt-[60px] bg-linear-to-r from-[#632EE3] to-[#9F62F2] min-h-[410px] m-auto text-center">
        //    <h1>hello app details {data.length}</h1>
        // </div>
        <>

        {/* <RatingChart></RatingChart> */}
        {/* <Example></Example> */}
            <div className="mx-5 md:mx-[80px]">
                <div className="m-5 md:m-[40px] grid grid-cols-1 md:grid-cols-2  items-center">
                <div className=" w-full md:max-w-[350px] text-center h-auto md:max-h-[350px]"><img className="w-full " src={singleApp.image}></img></div>
                <div className="md:ml-10 grid grid-cols-1">
                    <div>
                        <h1 className="text-[32px] font-bold">{title}</h1>
                        <h4>Developed by: <span className="text-[#632EE3] text-[20px] font-semibold">{companyName}</span></h4>
                    </div>
                    <div className="divider divider-[#001931]"></div>
                    <div className="grid grid-cols-1 md:grid-cols-3">
                        <div className="pb-10 md:ml-10 ">
                            <img src={downImg}></img>
                            <p>Downloads</p>
                            <h1 className="text-[40px] font-extrabold">{downloads}</h1>
                        </div>
                        
                        <div className="pb-10 md:ml-15">
                            <img src={ratingImg}></img>
                            <p>Average Ratings</p>
                            <h1 className="text-[40px] font-extrabold">{ratingAvg}</h1>
                        </div>
                        <div className="pb-10 md:ml-15">
                            <img src={reviewImg}></img>
                            <p>Total Reviews</p>
                            <h1 className="text-[40px] font-extrabold">{reviews}</h1>
                        </div>

                    </div>

                    <div>
                        <button onClick={() => handleInstall(id)} className="btn btn-active mt-5 text-white btn-success">{download ? "Installed" : "Install Now (225 MB)"}</button>
                    </div>
                </div>
            </div>

            <div className="divider divider-[#001931]"></div>

                <div>
                    <h1 className="text-[#001931] text-[24px] font-semibold">Rating</h1>

{/* BiaxialBarChart  */}
                    {/* <RatingChart></RatingChart> */}

                </div>

            <div className="divider divider-[#001931]"></div>

                <div>
                    <h1 className="text-[#001931] text-[24px] font-semibold">Description</h1> 
                    <p className="text-[#627382] text-[20px]">{description}</p>   
<br></br>
                    <p className="text-[#627382] text-[20px]">{descriptionTwo}</p>   
<br></br>
<br></br>
                    
                </div>    


            </div>
        </>
    )
}


export default AppDetails