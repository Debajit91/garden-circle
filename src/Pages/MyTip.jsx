import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import Loader from "../Components/Loader";

const MyTip = () => {
  const { user } = useContext(AuthContext);
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  console.log("User email:", user?.email);
  if (user && user.email) {
    const emailParam = encodeURIComponent(user.email.trim());
    console.log("Encoded email param:", emailParam);
    fetch(`http://localhost:3000/sharedTips/user?email=${emailParam}`)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        setTips(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Fetch failed:", error);
        setLoading(false);
      });
  }
}, [user]);

if(loading) return <Loader/>

if (!Array.isArray(tips)) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 text-center text-red-600">
      Error: Unexpected data format received from server.
    </div>
  );
}

  

  return (
     <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold text-green-800 mb-6 text-center">
        Your Shared Tips
      </h2>

      {tips.length === 0 ? (
        <p className="text-white text-2xl p-5 bg-green-800 rounded shadow">
          You Haven't Shared Any Tips Yet
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table-auto w-full border border-gray-300 shadow rounded">
            <thead className="bg-green-100 text-green-900">
              <tr>
                <th className="border px-4 py-2">Title</th>
                <th className="border px-4 py-2">Topic</th>
                <th className="border px-4 py-2">Description</th>
                <th className="border px-4 py-2">Image</th>
              </tr>
            </thead>
            <tbody>
              {tips.map((tip) => (
                <tr key={tip._id} className="hover:bg-green-900 text-center">
                  <td className="border px-4 py-2">{tip.title}</td>
                  <td className="border px-4 py-2">{tip.topic}</td>
                  <td className="border px-4 py-2">{tip.description}</td>
                  <td className="border px-4 py-2">
                    <img
                      alt={tip.title}
                      className="w-96 h-32 object-cover rounded mx-auto"
                      src={tip.imageUrl}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyTip;
