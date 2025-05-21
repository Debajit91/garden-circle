import React from "react";
import { Helmet } from "react-helmet";
import Slider from "../Components/Slider";
import FeaturedGardener from "../Components/FeaturedGardener";
import TipSection from "../Components/TipSection";

const Home = () => {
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
        <FeaturedGardener/>
        <TipSection/>

        {/* Extra Section */}

      </div>
    </>
  );
};

export default Home;
