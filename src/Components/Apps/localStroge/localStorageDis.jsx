/* eslint-disable no-irregular-whitespace */
import React, { useState } from "react";
import InstallCard from "./installCard";
import { toast } from "react-toastify";


const storeApp = localStorage.getItem('installApps')
const storedAppData = JSON.parse(storeApp)
// const localApp= localStorage.getItem('installApps')
// console.log('local storege data ', storedAppData[0])

const LocalStorageDis = ({data}) =>{
    // const [findData, setFindData] = useState(storedAppData)
    // console.log(data)
 const filteredData = data.filter(app => {
    return storedAppData.includes(app.id.toString())
})


    const handleUninstall = (id)=>{
       
        
        const storeApp = localStorage.getItem('installApps')
        const storedAppData = JSON.parse(storeApp)
        console.log(storedAppData, '--------')
        const findApp = storedAppData.filter(e => e !== id.toString())
        console.log(findApp)
        const jsonStringify =JSON.stringify(findApp)
        localStorage.setItem("installApps", jsonStringify)
        
         toast.success(`This ${id} Remove form local Storage`)
    }


    return(
        <>
            <div className="m-[80px] text-center">
                <h1 className="text-[48px] font-bold">Your Installed Apps</h1>
                <p className="text-[20px]">Explore All Trending Apps on the Market developed by us</p>
            </div>
            <div className="flex items-center justify-between">
                <h2 className="text-[24px]">{filteredData.length} Apps Found</h2>
                <div className="dropdown dropdown-bottom">
  <div tabIndex={0} role="button" className="btn m-1">Sort By Size ⬇️</div>
  <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><a>A - Z</a></li> 
    <li><a>Z - A</a></li>
  </ul>
</div>
            </div>
            {filteredData.map((data) => <InstallCard data={data} handleUninstall={handleUninstall}></InstallCard>)}
        </>
    )
}


export default LocalStorageDis