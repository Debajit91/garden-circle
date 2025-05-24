import Lottie from "lottie-react";
import loadingAnimation from "../assets/loading.json";
import React, { useEffect, useState } from "react";

const ExploreGardeners = () => {
  const [gardeners, setGardeners] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("https://gardencircle.vercel.app/explore-gardeners")
      .then(res => res.json())
      .then(data => {
        setGardeners(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Lottie animationData={loadingAnimation} className="w-64 h-64" loop autoplay />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center text-green-800 mb-10">
        Explore Gardeners
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {gardeners.map(gardener => (
          <div key={gardener._id} className="bg-white shadow-md rounded-xl p-5 text-center">
            <img
              src={gardener.avatar}
              alt={gardener.name}
              className="w-32 h-32 mx-auto rounded-full object-cover mb-4 border-4 border-green-300"
            />
            <h3 className="text-xl font-semibold text-green-800">{gardener.name}</h3>
            <p className="text-gray-600">Age: {gardener.age}</p>
            <p className="text-gray-600">Gender: {gardener.gender}</p>
            <p className="text-gray-600">Status: {gardener.status}</p>
            <p className="text-gray-600">Experience: {gardener.experiences}</p>
            <p className="mt-2 font-bold text-green-700">
              Shared Tips: {gardener.totalSharedTips || 0}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExploreGardeners;
