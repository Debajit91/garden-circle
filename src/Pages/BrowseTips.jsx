import React, { useState } from "react";
import { Link, useLoaderData } from "react-router";

const BrowseTips = () => {
  const sharedTips = useLoaderData();
  const publicTips = sharedTips.filter((tip) => tip.availability === "Public");
  const [selectedDifficulty, setSelectedDifficulty] = useState('');

  const filteredTips = selectedDifficulty? publicTips.filter(tip => 
    tip.difficulty === selectedDifficulty)
    :publicTips;
  return (
    <div className="container mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold text-green-900 mb-6 text-center">
        Some Tips You Can Find
      </h2>

      <div className="mb-6 text-center">
        <label className="mr-2 font-semibold">Filter by Difficulty:</label>
        <select
          value={selectedDifficulty}
          onChange={(e) => setSelectedDifficulty(e.target.value)}
          className="border px-3 py-2 rounded text-green-900"
        >
          <option value="">All</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      <table className="table-auto w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-green-100 text-green-900">
            <th className="border px-4 py-2">Title</th>
            <th className="border px-4 py-2">Category</th>
            <th className="border px-4 py-2">Image</th>
            <th className="border px-4 py-2"></th>
          </tr>
        </thead>
        <tbody>
          {filteredTips.map((tip) => (
            <tr
              key={tip._id}
              className="hover:bg-green-50 hover:text-green-700"
            >
              <td className="border px-4 py-2">{tip.title}</td>

              <td className="border px-4 py-2 text-center">{tip.category}</td>
              <td className="border px-4 py-2 flex justify-center">
                <img
                  alt={tip.title}
                  className="w-16 h-16 object-cover rounded"
                  src={tip.imageUrl}
                />
              </td>
              <td className="border px-4 py-2 text-center">
                {tip._id && (
                  <Link to={`/auth/tip-details/${tip._id}`}>
                    <button>See More</button>
                  </Link>
                )}
              </td>
            </tr>
          ))}
          {filteredTips.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center py-4 text-gray-500">
                <p className="mt-4">
                  No tips found for selected difficulty.
                </p>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default BrowseTips;
