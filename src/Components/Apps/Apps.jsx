/* eslint-disable no-irregular-whitespace */
import React, { Suspense, useState } from "react";
import { useLoaderData } from "react-router";
import Card from "../Card/Card";
import NoAppFound from "../../ErrorPages/NoAppFound";

const Apps = () =>{
 const [searchTerm, setSearchTerm] = useState('')
    const data = useLoaderData()


    // const handleSearch = (e)=> setSearchTerm(e)
const handleSearchTerm = (e)=>{
    setSearchTerm(e.target.value)
}


const filteredItems = data.filter(item =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())|| item.companyName.toLowerCase().includes(searchTerm.toLowerCase())
  );

// console.log(filteredItems.length, '-----------------------------8888888888888888888888888888--------------')


//     console.log(data)
    return(
        <>
            <div className="text-center mx-[80px] mt-20">
                <h1 className="text-[48px] font-bold">Our All Application</h1>
                <p className="text-[20px] text-[#627382]">Explore All Apps on the Market developed by us. We code for Millions</p>
            </div>
            <div className="flex justify-between mx-[80px] py-10 items-center">
                <div><h1 className="underline text-[36px] font-semibold">({filteredItems.length}) Apps Found</h1></div>
                <div>
                    <label className="input">
                        <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <g
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            strokeWidth="2.5"
                            fill="none"
                            stroke="currentColor"
                            >
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                            </g>
                        </svg>
                        <input type="text"placeholder="Search..." value={searchTerm} onChange={e => handleSearchTerm(e)} required className=" input-primary w-[200px]" />
                        {/* <input type="text" placeholder="Primary" className="input input-primary" /> */}
                    </label>
                </div>
            </div>
        

            {/* <div className=" mx-[80px] text-center grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"> */}
            
                {
                    // filteredItems.map((singleApp)=><Card singleApp={singleApp} key={singleApp.id}></Card>)

                    filteredItems.length === 0? <NoAppFound></NoAppFound>: 

                    <Suspense fallback={<span className="loading loading-bars loading-xl"></span>}>
                        <div className=" mx-[80px] text-center grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">{filteredItems.map((singleApp)=><Card singleApp={singleApp} key={singleApp.id}></Card>)}</div>
                    </Suspense>
            
                    // <Card
                }
            {/* </div> */}
        
        </>
    )
}


export default Apps