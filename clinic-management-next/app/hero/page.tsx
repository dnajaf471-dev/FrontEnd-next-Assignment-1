"use client";

import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa";

interface HeroProps {
  onBookClick: () => void;
  title?: string;
  subtitle?: string;
  imageSrc?: string;
  imageAlt?: string;
}

const Hero: React.FC<HeroProps> = ({
  onBookClick,
  title = "Welcome to MyClinic",
  subtitle = "Your health, our priority. Book your appointment online.",
  imageSrc = "/doctors.jpg",
  imageAlt = "Doctor with patient",
}) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleImageLoad = () => setImageLoaded(true);
  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  return (
    <section
      id="home"
      className="flex flex-col md:flex-row justify-between items-center gap-10 bg-green-50 px-12 py-20 mt-14 scroll-mt-20"
      aria-labelledby="hero-title"
    >
      <div className="max-w-lg">
        <h1 id="hero-title" className="text-4xl font-bold text-green-600 mb-4">
          {title}
        </h1>
        <p className="text-lg text-gray-800 mb-6">{subtitle}</p>
        <button
          onClick={onBookClick}
          className="flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-3 rounded-md font-bold hover:bg-green-700 transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          aria-label="Log in"
        >
          LOGIN <FaArrowRight className="text-xl" />
        </button>
      </div>
      <div className="relative">
        {imageError ? (
          <div className="w-[450px] h-[300px] bg-gray-200 rounded-lg shadow-lg flex items-center justify-center">
            <p className="text-gray-500">Image not available</p>
          </div>
        ) : (
          <>
            {!imageLoaded && (
              <div className="w-[450px] h-[300px] bg-gray-200 rounded-lg shadow-lg animate-pulse flex items-center justify-center">
                <span className="text-gray-400">Loading...</span>
              </div>
            )}
            <img
              src={imageSrc}
              alt={imageAlt}
              className={`w-[450px] rounded-lg shadow-lg transition-opacity duration-300 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={handleImageLoad}
              onError={handleImageError}
            />
          </>
        )}
      </div>
    </section>
  );
};

export default Hero;
