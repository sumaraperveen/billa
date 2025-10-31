"use client";
import React from "react";
import images from "next/image";
const Home: React.FC = () => {
  const images = ["/b.jpeg",
"/ba.jpeg",
"/bb.jpeg",
"/bn.jpeg",
"/bu.jpeg",
"/bm.jpeg",
"/bi.jpeg",
"/bbb.jpeg",
"/bbbb.jpeg",
"/bcc.jpeg",
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="text-center py-16 bg-gradient-to-r from-blue-700 to-blue-900 text-white rounded-2xl shadow-lg mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Welcome to <span className="text-yellow-300">Billa Builders</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl">
          Crafting modern communities and smart homes with a focus on innovation, trust, and excellence.
        </p>
        <button className="mt-6 bg-yellow-400 hover:bg-yellow-500 text-blue-900 px-6 py-2 font-semibold rounded-xl shadow">
          Learn More
        </button>
      </section>

      {/* Intro Section */}
      <section className="text-center max-w-4xl mx-auto mb-16 px-4">
        <h2 className="text-3xl font-bold text-blue-700 mb-4">Who We Are</h2>
        <p className="text-gray-700 leading-relaxed text-lg">
          Billa Builders is a leading construction and development company dedicated to turning visions into reality. 
          Our team of engineers and architects work to create sustainable societies, modern residences, and commercial spaces 
          that reflect quality and trust. Every project is crafted with attention to detail and delivered with excellence.
        </p>
      </section>

      {/* Gallery */}
      <section>
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
          Our Recent Projects
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {images.map((src, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-3 text-center">
              <img src={src} alt={`Project ${index + 1}`} className="w-full h-40 object-cover rounded-xl mb-2" />
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded-lg">
                Open
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
