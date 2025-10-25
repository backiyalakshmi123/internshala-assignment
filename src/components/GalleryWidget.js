


import React, { useState, useRef, useEffect } from "react";

export default function GalleryWidget() {
  const [images, setImages] = useState([
    "/images/img1.jpg",
    "/images/img2.jpg",
    "/images/img3.jpg",
    "https://images.pexels.com/photos/16895156/pexels-photo-16895156.jpeg",
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef(null);

  const visibleCount = 3; // Number of images visible at once

  const addImage = () => {
    const url = prompt("Enter image URL:");
    if (url) setImages([...images, url]);
  };

  const prev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const next = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, images.length - visibleCount));
  };

  // Optional: auto-calc width for accurate transform
  const [itemWidth, setItemWidth] = useState(0);
  useEffect(() => {
    if (carouselRef.current) {
      const width = carouselRef.current.offsetWidth / visibleCount;
      setItemWidth(width);
    }
    window.addEventListener("resize", () => {
      if (carouselRef.current) {
        const width = carouselRef.current.offsetWidth / visibleCount;
        setItemWidth(width);
      }
    });
  }, []);

  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 rounded-2xl p-6 shadow-2xl transform transition-transform duration-500 hover:scale-105">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-bold text-lg text-white">Gallery</h2>
        <button
          onClick={addImage}
          className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-full text-white font-semibold transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
        >
          + ADD IMAGE
        </button>
      </div>

      {/* Carousel */}
      <div className="overflow-hidden rounded-xl" ref={carouselRef}>
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * itemWidth}px)` }}
        >
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`gallery ${i + 1}`}
              className="flex-shrink-0 w-[calc(100%/3)] h-40 object-cover rounded-xl shadow-lg m-1 transform transition-transform duration-500 hover:scale-110 hover:shadow-2xl animate-pop"
            />
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-center mt-4 gap-4">
        <button
          onClick={prev}
          disabled={currentIndex === 0}
          className={`px-4 py-2 rounded-full text-white font-semibold transition-all duration-300 transform hover:scale-110 ${
            currentIndex === 0
              ? "opacity-50 cursor-not-allowed bg-gray-700"
              : "bg-gradient-to-r from-purple-500 to-pink-500 hover:shadow-lg"
          }`}
        >
          ←
        </button>
        <button
          onClick={next}
          disabled={currentIndex + visibleCount >= images.length}
          className={`px-4 py-2 rounded-full text-white font-semibold transition-all duration-300 transform hover:scale-110 ${
            currentIndex + visibleCount >= images.length
              ? "opacity-50 cursor-not-allowed bg-gray-700"
              : "bg-gradient-to-r from-purple-500 to-pink-500 hover:shadow-lg"
          }`}
        >
          →
        </button>
      </div>
    </div>
  );
}
