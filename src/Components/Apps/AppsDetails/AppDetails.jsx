/* eslint-disable no-irregular-whitespace */
import React from "react";
import { useLoaderData, useParams } from "react-router";
import downImg from '../../../assets/icon-downloads.png'
import ratingImg from '../../../assets/icon-ratings.png'
import reviewImg from '../../../assets/icon-review.png'
// import RatingChart from "./RatingChart";




const AppDetails = () =>{

    const {id} = useParams()
    const appId = parseInt(id)
    const data = useLoaderData()
    // console.log(data)
    const singleApp = data.find(app => app.id === appId)
    console.log(singleApp)
    const {downloads, ratingAvg, reviews, description, descriptionTwo, companyName, title}=singleApp
    const handleInstall = (id)=>{
        console.log(id, "================================")
    }

    return(
        // <div className="w-full pt-[60px] bg-linear-to-r from-[#632EE3] to-[#9F62F2] min-h-[410px] m-auto text-center">
        //    <h1>hello app details {data.length}</h1>
        // </div>
        <>
            <div className="mx-[80px]">
                <div className="m-[40px] flex items-center">
                <div className="max-w-[350px] max-h-[350px]"><img src={singleApp.image}></img></div>
                <div className="ml-10">
                    <div>
                        <h1 className="text-[32px] font-bold">{title}</h1>
                        <h4>Developed by: <span className="text-[#632EE3] text-[20px] font-semibold">{companyName}</span></h4>
                    </div>
                    <div className="divider divider-[#001931]"></div>
                    <div className="flex">
                        <div className="ml-10">
                            <img src={downImg}></img>
                            <p>Downloads</p>
                            <h1 className="text-[40px] font-extrabold">{downloads}</h1>
                        </div>
                        
                        <div className="md:ml-15">
                            <img src={ratingImg}></img>
                            <p>Average Ratings</p>
                            <h1 className="text-[40px] font-extrabold">{ratingAvg}</h1>
                        </div>
                        <div className="md:ml-15">
                            <img src={reviewImg}></img>
                            <p>Total Reviews</p>
                            <h1 className="text-[40px] font-extrabold">{reviews}</h1>
                        </div>

                    </div>

                    <div>
                        <button onClick={() => handleInstall(id)} className="btn btn-active text-white btn-success">Install Now ({downloads})</button>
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