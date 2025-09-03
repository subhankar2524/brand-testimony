"use client";
import { useState, useEffect } from "react";
import TestimonialCard from "./TestimonialCard";

const testimonials = [
  {
    image: "/testimony/1.png",
    name: "Sonal Salvi",
    role: "Marketing Manager – Hisense Middle East",
    text: "Working with Glimpse has been a great experience. Our social and digital performance have become much better, the visibility has increased; most importantly, the expertise on strategies has helped us improve our social platforms. The team has been supportive and on-call with best service.",
    rating: 5,
  },
  {
    image: "/testimony/2.png",
    name: "Sari Bou Karroum",
    role: "Media Director – Innocean – Hyundai – Genesis",
    text: "\"Glimpse is Dubai's best hidden gem...\" Pretty much every award-winning Korean project had Glimpse involved in it. Glimpse is our go-to agency when it comes to quality, on-time delivery, and creativity. Big team, big experience, and a great school. We have been working together for six years and counting.",
    rating: 5,
  },
  {
    image: "/testimony/3.png",
    name: "Another Person",
    role: "Founder – Example Inc.",
    text: "Amazing work! The results have been beyond expectations. The team is professional and always available for support.",
    rating: 5,
  },
  {
    image: "/testimony/4.png",
    name: "Jane Doe",
    role: "CEO – Startup Co.",
    text: "They completely transformed our digital presence. Highly recommend for creativity and strategic execution.",
    rating: 5,
  },
];

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

//   const prevSlide = () => {
//     setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
//   };

useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => clearInterval(interval); // cleanup on unmount
  }, []);


  return (
    <>
    <div className="py-5"></div>
    <h1 className="text-5xl font-bold py-6">What Clients Say.</h1>
    <div className="flex flex-col items-center space-y-6 w-full">
      {/* Cards */}
      <div className="relative w-full max-w-4xl overflow-hidden">
        <div
          className="flex transition-transform duration-700 h-full"
          style={{ transform: `translateX(-${current * 50}%)` }}
        >
          {testimonials.map((t, i) => (
            <div key={i} className="flex-shrink-0 w-1/2 px-2 flex">
              <TestimonialCard {...t} />
            </div>
          ))}
        </div>
      </div>

      {/* Indicators - one per card */}
      <div className="flex flex-wrap justify-center gap-2">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition ${
              current === i ? "bg-pink-500" : "bg-transparent border border-pink-400"
            }`}
          />
        ))}
      </div>
    </div>
    </>
  );
}
