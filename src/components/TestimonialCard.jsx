"use client";
import Image from "next/image";

export default function TestimonialCard({ image, name, role, text, rating }) {
  return (
    <div className="relative h-full w-full p-6 rounded-3xl shadow-lg bg-gradient-to-br from-[#7B2FF7] via-[#F107A3] to-[#FF6A00] text-white flex flex-col justify-between">
      {/* Profile */}
      <div>
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white">
            <Image src={image} alt={name} width={48} height={48} />
          </div>
          <div className="ml-3">
            <h3 className="font-semibold text-lg">{name}</h3>
            <p className="text-sm opacity-90">{role}</p>
          </div>
        </div>

        {/* Testimonial */}
        <p className="text-sm font-semibold leading-relaxed">{text}</p>
      </div>

      {/* Rating */}
      <div className="flex space-x-1 mt-4">
        {Array.from({ length: rating }).map((_, i) => (
          <span key={i} className="text-yellow-400 text-lg">★</span>
        ))}
      </div>
    </div>
  );
}
