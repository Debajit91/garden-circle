import React from "react";
import { Typewriter } from "react-simple-typewriter";

const FeaturedGardener = ({ gardeners }) => {
  return (
    <section>
      <h2 className="text-2xl py-4 text-center bg-gradient-to-r from-green-200 via-green-600 to-green-900 shadow-md border-2 border-white rounded-xl font-bold mb-4">
        Featured Gardeners
      </h2>
      <h2 className="text-2xl text-center font-bold py-3">
        Meet our{" "}
        <span className="text-green-800">
          <Typewriter
            words={["Top Gardeners", "Plant Experts", "Green Thumbs"]}
            loop={true}
            cursor
            cursorStyle="|"
            typeSpeed={80}
            deleteSpeed={50}
            delaySpeed={1500}
          />
        </span>
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {gardeners.map((gardener) => (
          <div
            key={gardener._id}
            className="bg-gradient-to-br from-green-200 via-green-600 to-green-900 rounded-xl shadow-md p-4 text-center border-2 border-white"
          >
            <img
              src={gardener.avatar}
              alt={gardener.name}
              className="w-24 h-24 mx-auto rounded-full object-cover"
            />
            <h3 className="text-xl mt-2 font-semibold">{gardener.name}</h3>
            <p className="text-gray-200">{gardener.location}</p>
            <p className="text-sm mt-1">{gardener.bio}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedGardener;
