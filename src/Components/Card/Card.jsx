/* eslint-disable no-irregular-whitespace */
import React from "react";
import ratingsIcon from '../../assets/icon-ratings.png'
import downloadIcon from '../../assets/icon-downloads.png'
import { Link } from "react-router";
// import { ratingsIcon } from '.';



const Card = ({singleApp}) =>{
 const {downloads, image, ratingAvg, title, companyName, id} = singleApp 

    return(
//         <div className=" text-center ">

//             <div className="card bg-base-100 min-h-[435px] rounded-2xl shadow-sm">
//   <figure className=" min-h-[220px] bg-[#D9D9D9] rounded-2xl ">
//     <img
//       src={image}
//       alt="Shoes" />
//   </figure>
//   <div className="card-body text-left">
//     <h2 className="card-title">
//       {title}
//       {/* <div className="badge badge-secondary">NEW</div> */}
//     </h2>
//     <p>{companyName}</p>
//     <div className="card-actions justify-between">
//       <div className="badge bg-[#F1F5E8] text-[#00D390] text-[16px]"><img className="w-[16px]" src={downloadIcon}></img> {downloads}</div>
//       <div className="badge bg-[#FFF0E1 text-[#FF8811] text-[16px]"><img className="w-[16px]" src={ratingsIcon}></img>{ratingAvg}</div>
//     </div>
//   </div>
// </div>



// {/*           
//            <div className="bg-white w-[348px] rounded-4xl" >
//             <div className="rounded-3xl">
//                 <img>
//                 </img>
//             </div>
//                 <h1>Forest: Focus for Productivity</h1>
//             <div>
//                 <p className="bg-[#F1F5E8] text-[#00D390] text-[16px]"></p>
//             </div>
//            </div> */}
//         </div>

      <Link to={`/apps/appDetails/${id}`}>
        <div className=" text-center ">

            <div className="card bg-base-100 min-h-[435px] rounded-2xl shadow-sm">
  <figure className=" min-h-[220px] bg-[#D9D9D9] rounded-2xl ">
    <img
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body text-left">
    <h2 className="card-title">
      {title}
      {/* <div className="badge badge-secondary">NEW</div> */}
    </h2>
    <p>{companyName}</p>
    <div className="card-actions justify-between">
      <div className="badge bg-[#F1F5E8] text-[#00D390] text-[16px]"><img className="w-[16px]" src={downloadIcon}></img> {downloads}</div>
      <div className="badge bg-[#FFF0E1 text-[#FF8811] text-[16px]"><img className="w-[16px]" src={ratingsIcon}></img>{ratingAvg}</div>
    </div>
  </div>
</div>



{/*           
           <div className="bg-white w-[348px] rounded-4xl" >
            <div className="rounded-3xl">
                <img>
                </img>
            </div>
                <h1>Forest: Focus for Productivity</h1>
            <div>
                <p className="bg-[#F1F5E8] text-[#00D390] text-[16px]"></p>
            </div>
           </div> */}
        </div>
      </Link>


    )
}


export default Card