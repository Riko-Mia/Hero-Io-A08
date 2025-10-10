/* eslint-disable no-irregular-whitespace */
import React from "react";

const StatesSection = () =>{

    return(
        <div className="w-full pt-[60px] bg-linear-to-r from-[#632EE3] to-[#9F62F2] min-h-[410px] m-auto text-center">
            <h1 className="text-[48px] p-[20px] font-bold text-white ">Trusted by Millions, Built for You</h1>
            {/* <div className=" justify-center text-center mt-6"> */}
                <div className=" max-w-[1440px] m-auto p-10 md:flex justify-around  text-white gap-8">
                <div className="py-5 md:py-1">
                    <p className="text-[16px]">Total Downloads</p>
                    <p className="text-[64px] font-extrabold">29.6 M</p>
                    <p className="text-[16px]">21% more than last month</p>
                </div>
                <div className="py-5 md:py-1">
                    <p className="text-[16px]">Total Downloads</p>
                    <p className="text-[64px] font-extrabold">906 K</p>
                    <p className="text-[16px]">46% more than last month</p>
                </div>
                <div className="py-5 md:py-1">
                    <p className="text-[16px]">Total Downloads</p>
                    <p className="text-[64px] font-extrabold">132 +</p>
                    <p className="text-[16px]">31 more will Launch</p>
                </div>
            </div>
            {/* </div> */}
        </div>
    )
}


export default StatesSection