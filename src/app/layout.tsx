"use client";
import React, { useState } from "react";
import Link from "next/link";
import "./globals.css";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-800">
        {/* Navbar */}
        <nav className="bg-blue-700 text-white shadow-md">
          <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold">Billa Builders</h1>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-6">
              <Link href="/" className="hover:text-yellow-300">Home</Link>
              <Link href="/about" className="hover:text-yellow-300">About</Link>
              <Link href="/contact" className="hover:text-yellow-300">Contact</Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col justify-center items-center"
            >
              <span className={`block h-0.5 w-6 bg-white mb-1 transition-all ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`}></span>
              <span className={`block h-0.5 w-6 bg-white mb-1 transition-all ${menuOpen ? "opacity-0" : ""}`}></span>
              <span className={`block h-0.5 w-6 bg-white transition-all ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`}></span>
            </button>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="md:hidden bg-blue-600 px-4 pb-4 space-y-2">
              <Link href="/" onClick={() => setMenuOpen(false)} className="block hover:bg-blue-500 px-2 py-1 rounded">Home</Link>
              <Link href="/about" onClick={() => setMenuOpen(false)} className="block hover:bg-blue-500 px-2 py-1 rounded">About</Link>
              <Link href="/contact" onClick={() => setMenuOpen(false)} className="block hover:bg-blue-500 px-2 py-1 rounded">Contact</Link>
            </div>
          )}
        </nav>

        {/* Page Content */}
        <main className="p-6">{children}</main>

        {/* Footer */}
        <footer className="text-center text-sm py-4 bg-gray-200 mt-8">
          © 2025 Billa Builders — All Rights Reserved.
        </footer>
      </body>
    </html>
  );
};

export default Layout;
