import React from "react";
import { useLoaderData } from "react-router";
import Loader from "../Components/Loader";

const TipDetails = () => {
  const tip = useLoaderData();
  
  return (
    <div className="p-6 max-w-7xl mx-auto bg-white shadow rounded-xl">
      <h2 className="text-3xl font-bold text-green-800 mb-4">{tip.title}</h2>
      <img
        src={tip.imageUrl}
        alt={tip.title}
        className="w-full h-72 object-cover rounded"
      />
      <div className="mt-4 space-y-2 text-green-800">
        <p>
          <strong>Category:</strong> {tip.category}
        </p>
        <p>
          <strong>Difficulty:</strong> {tip.difficulty}
        </p>
        <p>
          <strong>Topic:</strong> {tip.topic}
        </p>
        <p className="text-gray-700">Description: {tip.description}</p>
      </div>
    </div>
  );
};

export default TipDetails;
