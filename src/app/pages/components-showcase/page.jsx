"use client";
import { useState } from "react";
import Image from "next/image";
const DisplayComponents = () => {
  const [position, setPosition] = useState(50);

  // Clean JavaScript version (No TypeScript colons)
  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    let x = 0;

    // Check if it's a Touch event (Mobile) or Mouse event (Desktop)
    if (e.touches && e.touches.length > 0) {
      x = e.touches[0].clientX;
    } else {
      x = e.clientX;
    }

    const relativeX = x - rect.left;
    const percent = (relativeX / rect.width) * 100;

    // Constraints to keep slider within 0-100%
    setPosition(Math.min(Math.max(percent, 0), 100));
  };
  return (
    <>
      <div className="mt-20">
        <section className="max-w-7xl mx-auto pb-6 px-6">
          <h2 className="text-4xl font-light mb-4 section-title">Bento Grid</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl md:col-span-2 bg-zinc-900 text-white p-12 flex flex-col justify-between aspect-video md:aspect-auto">
              <h3 className="text-4xl font-light">Sustainable Urbanism</h3>
              <p className="text-zinc-400 max-w-sm">
                Designing net-zero environments that redefine the relationship
                between nature and the city.
              </p>
            </div>

            <div className="rounded-xl bg-white border border-zinc-200 p-8 hover:bg-zinc-50 transition-colors">
              <div className="h-12 w-12 bg-zinc-100 mb-6 rounded-full flex items-center justify-center italic text-lg font-serif">
                R
              </div>
              <h4 className="text-xl mb-2">Residential</h4>
              <p className="text-zinc-500 text-sm">
                Bespoke luxury villas tailored to the Indian climate and
                lifestyle.
              </p>
            </div>

            <div className="bg-zinc-100 p-8 rounded-xl">
              <h4 className="text-xl mb-2">Interior Curation</h4>
              <ul className="text-zinc-500 text-sm space-y-2 mt-4">
                <li>• Custom Furniture</li>
                <li>• Material Selection</li>
                <li>• Lighting Design</li>
              </ul>
            </div>

            <div
              className=" md:col-span-2 bg-cover bg-center h-64 relative group"
              // style="background-image: url('arch-sketch.jpg')"
            >
              <div className="rounded-xl absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex items-center justify-center">
                <button className="text-white border-b border-white pb-1 tracking-widest uppercase text-xs">
                  Explore Process
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div className="max-w-7xl mx-auto px-6 mb-6">
        <section className="rounded-xl relative aspect-5/2 overflow-hidden bg-zinc-100 group">
          <div
            className="relative w-full h-full cursor-col-resize"
            onMouseMove={handleMove}
            onTouchMove={handleMove}
          >
            {/* After Image */}
            <Image
              src="/my-images/after.webp"
              alt="After"
              fill
              className="object-cover"
              priority
            />

            {/* Before Image */}
            <div
              className="absolute inset-0 z-10 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <Image
                src="/my-images/before.png"
                alt="Before"
                fill
                className="object-cover"
              />
            </div>

            {/* Handle */}
            <div
              className="absolute inset-y-0 z-20 w-0.5 bg-white pointer-events-none"
              style={{ left: `${position}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-xl flex items-center justify-center">
                <span className="text-[10px] text-zinc-400"></span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default DisplayComponents;
