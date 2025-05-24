import React, { useContext, useState } from "react";
import { FaRegThumbsUp, FaThumbsUp } from "react-icons/fa";
import { useLoaderData } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";


const TipDetails = () => {
  const user = useContext(AuthContext);
  const tip = useLoaderData();
  const [totalLiked, setTotalLiked] = useState(tip.totalLiked || 0);
  const [liked, setLiked] = useState(false);

  const id = typeof tip._id === "object" && tip._id.$oid ? tip._id.$oid : tip._id;

  const handleLike = async () => {
    if (liked) return;

    
      const res = await fetch(`https://gardencircle.vercel.app/sharedTips/like/${id}`, {
        method: 'PATCH',
        headers: {
          'content-type': 'application/json',
        },
        body: JSON.stringify({email: user.email})
      });

      if (res.ok) {
        setTotalLiked(totalLiked + 1);
        setLiked(true);
      } 
  };

  return (
    <div className="p-6 max-w-7xl mx-auto bg-white shadow rounded-xl">
      <h2 className="text-3xl font-bold text-green-800 mb-4">{tip.title}</h2>
      <img src={tip.imageUrl} alt={tip.title} className="w-full h-72 object-cover rounded" />
      <div className="mt-4 space-y-2 text-green-800">
        <p><strong>Category:</strong> {tip.category}</p>
        <p><strong>Difficulty:</strong> {tip.difficulty}</p>
        <p><strong>Topic:</strong> {tip.topic}</p>
        <p className="text-gray-700">Description: {tip.description}</p>
      </div>
      <div className="mt-6 flex items-center">
        <button
          onClick={handleLike}
          className={`flex items-center gap-2 px-4 py-2 rounded shadow ${liked ? "bg-green-600 text-white" : "bg-green-100 text-green-800"} hover:shadow-lg transition`}
        >
          {liked ? <FaThumbsUp /> : <FaRegThumbsUp />} {liked ? "Liked" : "Like"} ({totalLiked})
        </button>
      </div>
    </div>
  );
};


export default TipDetails;
