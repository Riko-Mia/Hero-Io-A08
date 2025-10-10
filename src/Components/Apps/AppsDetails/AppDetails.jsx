/* eslint-disable no-irregular-whitespace */
import React from "react";
import { useLoaderData, useParams } from "react-router";
import downImg from '../../../assets/icon-downloads.png'
import ratingImg from '../../../assets/icon-ratings.png'
import reviewImg from '../../../assets/icon-review.png'
import RatingChart from "./RatingChart";

const AppDetails = () =>{

    const {id} = useParams()
    const appId = parseInt(id)
    const data = useLoaderData()
    // console.log(data)
    const singleApp = data.find(app => app.id === appId)
    console.log(singleApp)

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
                        <h1 className="text-[32px] font-bold">SmPlan:ToDo List with Reminder</h1>
                        <h4>Developed by:<span className="text-[#632EE3] text-[20px] font-semibold">{'heiwojefi'}</span></h4>
                    </div>
                    <div className="divider divider-[#001931]"></div>
                    <div className="flex">
                        <div className="ml-10">
                            <img src={downImg}></img>
                            <p>Downloads</p>
                            <h1 className="text-[40px] font-extrabold">8M</h1>
                        </div>
                        
                        <div className="md:ml-15">
                            <img src={ratingImg}></img>
                            <p>Average Ratings</p>
                            <h1 className="text-[40px] font-extrabold">4.9</h1>
                        </div>
                        <div className="md:ml-15">
                            <img src={reviewImg}></img>
                            <p>Total Reviews</p>
                            <h1 className="text-[40px] font-extrabold">54K</h1>
                        </div>

                    </div>

                    <div>
                        <button className="btn btn-active text-white btn-success">Install Now (291 MB)</button>
                    </div>
                </div>
            </div>

            <div className="divider divider-[#001931]"></div>

                <div>
                    <h1 className="text-[#001931] text-[24px] font-semibold">Rating</h1>

{/* BiaxialBarChart  */}
                    <RatingChart></RatingChart>

                </div>

            <div className="divider divider-[#001931]"></div>

                <div>
                    <h1 className="text-[#001931] text-[24px] font-semibold">Description</h1> 
                    <p className="text-[#627382] text-[20px]">This focus app takes the proven Pomodoro technique and makes it even more practical for modern lifestyles. Instead of just setting a timer, it builds a complete environment for deep work, minimizing distractions and maximizing concentration. Users can create custom work and break intervals, track how many sessions they complete each day, and review detailed statistics about their focus habits over time. The design is minimal and calming, reducing cognitive load so you can focus entirely on the task at hand. Notifications gently let you know when to pause and when to resume, helping you maintain a healthy rhythm between work and rest.
</p>   
<br></br>
                    <p className="text-[#627382] text-[20px]">This focus app takes the proven Pomodoro technique and makes it even more practical for modern lifestyles. Instead of just setting a timer, it builds a complete environment for deep work, minimizing distractions and maximizing concentration. Users can create custom work and break intervals, track how many sessions they complete each day, and review detailed statistics about their focus habits over time. The design is minimal and calming, reducing cognitive load so you can focus entirely on the task at hand. Notifications gently let you know when to pause and when to resume, helping you maintain a healthy rhythm between work and rest.
</p>   
<br></br>
<br></br>
                    
                </div>    


            </div>
        </>
    )
}


export default AppDetails