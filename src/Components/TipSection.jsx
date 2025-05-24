import React, { useEffect, useState } from 'react';
import Loader from './Loader';
import { FaThumbsUp } from 'react-icons/fa';

const TipSection = () => {
    const [trendingTips, setTrendingTips]=useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        fetch('https://gardencircle.vercel.app/sharedTips/trending')
        .then(res => res.json())
        .then(data =>{
            setTrendingTips(data);
            setLoading(false);
        })
    },[]);

    if(loading) return <Loader></Loader>
    return (
        <section>
           <h2 className='text-2xl text-center bg-gradient-to-r from-green-200 via-green-600 to-green-900 shadow-md border-2 border-white rounded-xl py-4 font-bold mb-4'>
             Top Trending Tips
           </h2>
           <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {trendingTips.map((tip) => (
            <div key={tip._id} className="bg-green-50 border border-green-200 rounded-xl p-5 shadow hover:shadow-md transition">
              <h3 className="text-lg font-semibold text-green-900 mb-2">{tip.title}</h3>
              <p className="text-sm text-gray-700">{tip.category}</p>
              <div className="mt-2 flex items-center gap-2 text-green-700">
                <FaThumbsUp /> {tip.totalLiked ?? 0}
              </div>
            </div>
          ))}
        </div>
        </section>
    );
};

export default TipSection;