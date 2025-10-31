"use client";
import React from "react";

const About: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-4xl font-bold text-blue-700 mb-6">About Billa Builders</h1>
      <p className="text-gray-700 max-w-3xl leading-relaxed text-lg mb-8">
        Founded with a vision to redefine construction standards, Billa Builders delivers projects that combine style, 
        sustainability and strength. Our portfolio includes housing societies, luxury residences, and commercial projects 
        built to last for generations. We believe in honesty, transparency, and timely delivery as the cornerstones of our work.
      </p>
      <div className="bg-white shadow-lg rounded-2xl p-6 max-w-2xl">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">Our Mission</h2>
        <p className="text-gray-700">
          To create safe, modern and affordable living spaces that enhance lifestyle and community growth through innovation and commitment.
        </p>
      </div>
    </div>
  );
};

export default About;
