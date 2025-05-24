import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import Loader from "../Components/Loader";
import toast from "react-hot-toast";

const UpdateTip = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tip, setTip] = useState(null);

  useEffect(() => {
    fetch(`https://gardencircle.vercel.app/sharedTips/${id}`)
      .then((res) => res.json())
      .then((data) => setTip(data));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const updatedTip = {
      title: form.title.value,
      topic: form.topic.value,
      description: form.description.value,
      imageUrl: form.imageUrl.value,
      difficulty: form.difficulty.value,
      category: form.category.value,
      availability: form.availability.value,
    };

    fetch(`https://gardencircle.vercel.app/sharedTips/update/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedTip),
    })
      .then((res) => res.json())
      .then(() => {
        toast.success("Tip updated successfully!");
        navigate("/auth/my-tip");
      });
  };

  if (!tip) return <Loader />;

  return (
    <div className="max-w-2xl mx-auto p-6 bg-gradient-to-b from-green-200 via-green-600 to-green-900 shadow rounded mt-10">
      <h2 className="text-2xl font-bold text-green-900 mb-6">Update Tip</h2>
      <form
        onSubmit={handleSubmit}
        className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg space-y-6"
      >
        <h2 className="text-2xl font-bold text-green-700 text-center">
          Update Your Gardening Tip
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Title
            </label>
            <input
              name="title"
              defaultValue={tip.title}
              className="w-full input border rounded px-3 py-2"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Topic
            </label>
            <input
              name="topic"
              defaultValue={tip.topic}
              className="w-full input border rounded px-3 py-2"
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-gray-700 font-medium mb-1">
              Description
            </label>
            <textarea
              name="description"
              defaultValue={tip.description}
              className="w-full textarea border rounded px-3 py-2 h-24"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Image URL
            </label>
            <input
              name="imageUrl"
              defaultValue={tip.imageUrl}
              className="w-full input border rounded px-3 py-2"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Difficulty
            </label>
            <select
              name="difficulty"
              defaultValue={tip.difficulty}
              className="w-full input border rounded px-3 py-2"
            >
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Category
            </label>
            <input
              name="category"
              defaultValue={tip.category}
              className="w-full input border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Availability
            </label>
            <select
              name="availability"
              defaultValue={tip.availability}
              className="w-full input border rounded px-3 py-2"
            >
              <option>Public</option>
              <option>Private</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Email
            </label>
            <input
              name="email"
              defaultValue={tip.email}
              className="w-full input text-green-800 bg-gray-100 border rounded px-3 py-2"
              readOnly
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Name</label>
            <input
              name="name"
              defaultValue={tip.name}
              className="w-full input bg-gray-100 border text-green-800 rounded px-3 py-2"
              readOnly
            />
          </div>
        </div>

        <div className="text-center">
          <button
            type="submit"
            className="btn bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded shadow-md transition duration-300"
          >
            Update Tip
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateTip;
