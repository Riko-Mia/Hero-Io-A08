/* eslint-disable no-irregular-whitespace */
import React from "react";
import bannerImg from '../../assets/hero.png'

const Banner = () =>{

    return(
        <div className="min-h-[940px] m-auto text-center">
           <h1 className="text-[#001931] text-[72px] font-bold mt-[80px]">We Build</h1>
           <h1 className="text-[#001931] text-[72px] font-bold"><span className="text-[#9F62F2] text-linear-to-r from-[#632EE3] to-[#9F62F2]">Productive</span> Apps</h1>
           <p className="text-[#627382] text-[20px]">At HERO.IO , we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.</p>
           <p className="text-[#627382] text-[20px]">Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
           <div className="bg-white p-6 mt-[40px]">
            <a target="_blank" className="m-2 " href="https://play.google.com/store/games?hl=en&pli=1"><button className="btn btn-neutral btn-outline">Google Play</button></a>
            <a target="_blank" className="m-2" href="https://www.apple.com/app-store/"><button className="btn btn-neutral btn-outline">App Stor</button></a>
            
            </div>

            <img className="mt-[40px] justify-center m-auto" src={bannerImg}></img>
        </div>
    )
}


export default Banner