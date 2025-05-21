import React from 'react';

const FeaturedPlants = () => {

    const plants = [
      {
        name: "Snake Plant",
        care: "Water once every 2 weeks. Indirect sunlight preferred.",
        img: "https://i.ibb.co/ccTtxHFC/snakeplant.jpg"
      },
      {
        name: "Spider Plant",
        care: "Keep soil slightly moist. Bright, indirect light.",
        img: "https://i.ibb.co/PZmsjPJ1/spiderplant.jpg"
      },
      {
        name: "Peace Lily",
        care: "Low light tolerant. Water when topsoil is dry.",
        img: "https://i.ibb.co/d4wZ1dNx/peacelilly.jpg"
      }
    ]

    return (
        <section className="max-w-7xl mx-auto py-4">
  <h2 className="text-2xl text-center bg-gradient-to-r from-green-200 via-green-600 to-green-900 shadow-md border-2 border-white rounded-xl py-4 font-bold mb-4">🌿 Featured Plants of the Month</h2>
  <div className="grid md:grid-cols-3 gap-6">
    {plants.map((plant, i) => (
      <div key={i} className="bg-gradient-to-b from-green-200 via-green-600 to-green-900 shadow-md border-2 border-white rounded-xl p-5 hover:shadow-lg">
        <img src={plant.img} alt={plant.name} className="h-40 w-full object-cover rounded-md mb-3" />
        <h3 className="text-xl font-bold text-white">{plant.name}</h3>
        <p className="text-white">{plant.care}</p>
      </div>
    ))}
  </div>
</section>
    );
};

export default FeaturedPlants;