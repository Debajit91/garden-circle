import React from "react";
import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

const slides = [
  {
    title: "Urban Garden Meetup",
    description:
      "Join us for a rooftop garden tour and seed exchange in Dhaka!",
    image: "/images/slide1.jpg",
    button: "Join Event",
    link: "/events/urban-meetup",
  },
  {
    title: "Composting Workshop",
    description: "Learn how to turn kitchen waste into rich garden soil.",
    image: "/images/slide2.jpg",
    button: "Register Now",
    link: "/events/composting-workshop",
  },
  {
    title: "Balcony Garden Challenge",
    description: "Show off your small space garden and win exciting prizes!",
    image: "/images/slide3.jpg",
    button: "Submit Entry",
    link: "/events/balcony-challenge",
  },
];
const Slider = () => {
  return (
    <div className="w-full h-[500px] mt-6">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        loop
        className="rounded-xl w-full h-full border-2 border-white"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div
              className="w-full h-full bg-cover bg-center flex items-center justify-end px-10"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="bg-white/80 p-6 rounded-xl max-w-md">
                <h2 className="text-3xl font-bold mb-2 text-green-800">{slide.title}</h2>
                <p className="mb-4 text-gray-700">{slide.description}</p>
                <a
                  href={slide.link}
                  className="inline-block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                >
                  {slide.button}
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;
