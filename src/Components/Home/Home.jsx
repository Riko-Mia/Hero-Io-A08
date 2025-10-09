import React from "react";
import Banner from "../BannerSection/BannerSection";
import StatesSection from "../StatesSection/StatesSection";
import TrdndingApps from "../TrdndingApps/TrdndingApps";
import { useLoaderData } from "react-router";
import HomeCardView from "../Card/HomeCardView";

const Home = () =>{
    const data = useLoaderData()
    // console.log(data)

    return(
        <div className="bg-[#D2D2D2]">
            {/* <h1>home page</h1> */}
            <Banner></Banner>
            <StatesSection></StatesSection>
            <TrdndingApps></TrdndingApps>
            <HomeCardView data={data}></HomeCardView>
        </div>
    )
}


export default Home