//src/components/BrandGrid.jsx
"use client";
import { useEffect, useState } from "react";
import BrandCard from "./BrandCard";

const brands = [
  { src: "/logos/1.png", alt: "Genesis" },
  { src: "/logos/2.png", alt: "Chaumet" },
  { src: "/logos/3.png", alt: "Dubai Holding" },
  { src: "/logos/4.png", alt: "Novo Cinemas" },
  { src: "/logos/5.png", alt: "Shiseido" },
  { src: "/logos/6.png", alt: "United Foods" },
  { src: "/logos/7.png", alt: "Dolce Gabbana" },
  { src: "/logos/8.png", alt: "Expo 2020" },
  { src: "/logos/9.png", alt: "Adidas" },
  { src: "/logos/10.png", alt: "Al Ain" },
  { src: "/logos/11.png", alt: "Jaeger-LeCoultre" },
  { src: "/logos/12.png", alt: "Gulf Film" },
  { src: "/logos/13.png", alt: "Samsung" },
  { src: "/logos/14.png", alt: "UAE Pavilion" },
];


const layoutPattern = [1, 2, 3, 2, 3, 2, 1];

export default function BrandGrid() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTick((t) => t + 1);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  let cardIndex = 0;

  return (
    <>
    <h1 className="text-5xl font-bold py-6">Clients.</h1>
    <section className="bg-[#0a0a0f] py-12 px-4">
      <div className="max-w-6xl mx-auto flex justify-center items-center gap-2">
        {layoutPattern.map((cardsInColumn, columnIndex) => (
          <div 
            key={columnIndex} 
            className="flex flex-col justify-center items-center gap-2"
          >
            {Array.from({ length: cardsInColumn }).map((_, rowIndex) => {
              return (
                <div key={`${columnIndex}-${rowIndex}`} className="w-35 h-35">
                  <BrandCard images={brands} tick={tick} />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
    </>
  );
}