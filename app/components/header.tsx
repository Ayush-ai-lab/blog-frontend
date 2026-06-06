"use client";

import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navbar */}
        <div className="flex items-center justify-between h-20 py-3">
          
          {/* Logo */}
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">
              Logo
            </h1>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#">Home</a>
            <a href="#">Contact Us</a>
            <a href="#">Category</a>
            <a href="#">About</a>
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            
            {/* Login Button */}
            <button className="hidden sm:block px-5 py-2 rounded-full bg-blue-500 text-white">
              Login
            </button>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden text-2xl"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <nav className="md:hidden flex flex-col gap-4 py-4 border-t">
            <a href="#">Home</a>
            <a href="#">Contact Us</a>
            <a href="#">Category</a>
            <a href="#">About</a>

            <button className="w-full py-2 rounded-full bg-blue-500 text-white">
              Login
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}