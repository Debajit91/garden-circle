import React from "react";
import { Helmet } from "react-helmet";
import Slider from "../Components/Slider";
import FeaturedGardener from "../Components/FeaturedGardener";
import TipSection from "../Components/TipSection";
import { useLoaderData } from "react-router";
import FeaturedPlants from "../Components/FeaturedPlants";
import GardeningQA from "../Components/GardeningQA";

const Home = () => {
    const gardeners = useLoaderData();
  return (
    <>
      <Helmet>
        <title>GardenCircle | Home</title>
        <meta
          name="description"
          content="Emphasizes community and shared passion."
        />
      </Helmet>
      <div className="space-y-20">
        <Slider/>
        <FeaturedGardener gardeners={gardeners}/>
        <TipSection/>

        {/* Extra Section */}
        <FeaturedPlants/>
        <GardeningQA/>
      </div>
    </>
  );
};

export default Home;
