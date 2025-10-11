/* eslint-disable no-irregular-whitespace */
// import { toast } from "react-toastify"
import downlodIcon from "../../../assets/icon-downloads.png"
import ratingsIcon from "../../../assets/icon-ratings.png"

const InstallCard = ({data, handleUninstall}) =>{


    
// console.log(data)
    return(
        <div className="my-5">
            <div className="bg-[#D9D9D9] flex justify-between items-center">
                <div className="h-[80px] p-[10px] flex items-center">
                <img className="w-[60px] rounded-sm" src={data.image}></img>
                <div className="px-3">
                    <h4>Forst: {data.title}</h4>
                    <div className="flex space-x-2"><div className="flex items-center "><img className="w-[20px] h-[20px]" src={downlodIcon}></img> {data.downloads}</div>
                    <div className="flex items-center "><img className="w-[20px] h-[20px]" src={ratingsIcon}></img> {data.ratingAvg}</div> 
                    
                       <p> 258 mb</p></div>
                </div>
            </div>
                        <button onClick={() => handleUninstall(data.id)} className="btn btn-success me-3 text-white">Uninstall</button>
            </div>

        </div>
    )
}


export default InstallCard