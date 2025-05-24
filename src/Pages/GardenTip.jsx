import React, { useContext, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";

const GardenTip = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    topic: "",
    difficulty: "Easy",
    description: "",
    imageUrl: "",
    category: "Plant Care",
    availability: "Public",
    email: user?.email || "",
    name: user?.displayName || "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("https://gardencircle.vercel.app/sharedTips",{
      method: 'POST',
      headers: {
        'content-type': 'application/json',
      },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          toast.success("Garden tip shared successfully!");
          navigate("/auth/my-tip");
        } else {
          toast.error("Failed to share tip");
        }
      })
      .cath(() => toast.error("Something went wrong"));
  };
  return (
    <div className="max-w-2xl mx-auto p-6 bg-gradient-to-bl from-green-200 via-green-600 to-green-900 rounded-xl shadow-md mt-10">
      <h2 className="text-2xl font-semibold mb-6 text-white text-center">
        Share a Garden Tip
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label>
          <span className=" font-medium mb-1">Title</span>
          <input
            type="text"
            name="title"
            required
            value={formData.title}
            onChange={handleChange}
            className="input input-bordered bg-gray-100 text-green-900 font-semibold w-full"
          />
        </label>

        <label>
          <span className="font-medium mb-1">Plant Type / Topic</span>
          <input
            type="text"
            name="topic"
            required
            value={formData.topic}
            onChange={handleChange}
            className="input input-bordered bg-gray-100 text-green-900 w-full"
          />
        </label>

        <label>
          <span className="font-medium mb-1">Difficulty Level</span>
          <select
            name="difficulty"
            value={formData.difficulty}
            onChange={handleChange}
            className="select select-bordered bg-gray-100 text-green-900 w-full"
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </label>

        <label>
          <span className=" font-medium mb-1">Description</span>
          <textarea
            name="description"
            required
            value={formData.description}
            onChange={handleChange}
            className="textarea textarea-bordered w-full text-green-900 bg-gray-100"
          ></textarea>
        </label>

        <label>
          <span className=" font-medium mb-1">Image URL</span>
          <input
            type="text"
            name="imageUrl"
            required
            value={formData.imageUrl}
            onChange={handleChange}
            className="input input-bordered bg-gray-100 text-green-900 w-full"
          />
        </label>

        <label>
          <span className=" font-medium mb-1">Category</span>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="select select-bordered bg-gray-100 text-green-900 w-full"
          >
            <option>Composting</option>
            <option>Plant Care</option>
            <option>Vertical Gardening</option>
            <option>Soil Health</option>
            <option>Indoor Gardening</option>
          </select>
        </label>

        <label>
          <span className=" font-medium mb-1 ">Availability</span>
          <select
            name="availability"
            value={formData.availability}
            onChange={handleChange}
            className="select select-bordered bg-gray-100 text-green-900 w-full"
          >
            <option>Public</option>
            <option>Hidden</option>
          </select>
        </label>

        <label>
          <span className=" font-medium mb-1">User Name</span>
          <input
            type="text"
            value={formData.name}
            readOnly
            className="input input-bordered w-full bg-green-900"
          />
        </label>

        <label>
          <span className=" font-medium mb-1">User Email</span>
          <input
            type="email"
            value={formData.email}
            readOnly
            className="input input-bordered w-full bg-green-900"
          />
        </label>

        <button
          type="submit"
          className="bg-green-700 hover:bg-green-800 text-white font-semibold px-6 py-2 mt-4 rounded w-full"
        >
          Share Tip
        </button>
      </form>
    </div>
  );
};

export default GardenTip;
