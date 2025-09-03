// src/components/BrandCard.jsx
"use client";
import { useEffect, useState } from "react";

export default function BrandCard({ images, tick }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(0);
  const [isRevealing, setIsRevealing] = useState(false);
  const [disableTransition, setDisableTransition] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const newIndex = Math.floor(Math.random() * images.length);
      setNextIndex(newIndex);
      setIsRevealing(true);

      // after both halves finish (600ms total)
      setTimeout(() => {
        setCurrentIndex(newIndex);
        setIsRevealing(false);

        // 🔑 Temporarily disable transition so halves "reset" instantly
        setDisableTransition(true);
        requestAnimationFrame(() => {
          setDisableTransition(false);
        });
      }, 600);
    }, Math.random() * 700);

    return () => clearTimeout(timeout);
  }, [tick, images.length]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#161622] rounded-2xl shadow-md">
      {/* Next image always in background */}
      <img
        src={images[nextIndex].src}
        alt={images[nextIndex].alt}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Top half of current image */}
      <div
        className={`absolute bottom-1/2 left-0 w-full overflow-hidden 
          ${disableTransition ? "" : "transition-all duration-300 ease-in-out"}
          ${isRevealing ? "h-0" : "h-1/2"}`}
      >
        <img
          src={images[currentIndex].src}
          alt={images[currentIndex].alt}
          className="w-full h-full object-cover object-top"
        />
      </div>

      {/* Bottom half of current image (delayed) */}
      <div
        className={`absolute bottom-0 left-0 w-full overflow-hidden 
          ${disableTransition ? "" : "transition-all duration-300 ease-in-out"}
          ${isRevealing ? "h-0 delay-300" : "h-1/2"}`}
      >
        <img
          src={images[currentIndex].src}
          alt={images[currentIndex].alt}
          className="w-full h-full object-cover object-bottom"
        />
      </div>

      <style jsx>{`
        .delay-300 {
          transition-delay: 300ms;
        }
      `}</style>
    </div>
  );
}
