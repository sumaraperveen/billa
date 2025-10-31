"use client";
import React from "react";

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <h1 className="text-4xl font-bold text-blue-700 mb-6">Get in Touch</h1>
      <p className="text-gray-700 mb-8 text-center max-w-xl">
        Have a question or want to discuss your next project with Billa Builders? 
        Fill out the form below and our team will get back to you shortly.
      </p>

      <form className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md space-y-4">
        <input type="text" placeholder="Your Name" className="w-full border p-2 rounded-lg" />
        <input type="email" placeholder="Your Email" className="w-full border p-2 rounded-lg" />
        <textarea placeholder="Your Message" className="w-full border p-2 rounded-lg h-28"></textarea>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg w-full font-semibold">
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
