"use client";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0f0f0f]/90 backdrop-blur-sm border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <span className="text-[#6C63FF] font-bold text-xl">MM</span>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-gray-300 font-medium">
          <li><a href="#about" className="hover:text-[#6C63FF] transition-colors">About</a></li>
          <li><a href="#projects" className="hover:text-[#6C63FF] transition-colors">Projects</a></li>
          <li><a href="#skills" className="hover:text-[#6C63FF] transition-colors">Skills</a></li>
          <li><a href="#contact" className="hover:text-[#6C63FF] transition-colors">Contact</a></li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-gray-300 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="space-y-1.5">
            <span className={`block w-6 h-0.5 bg-gray-300 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}></span>
            <span className={`block w-6 h-0.5 bg-gray-300 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}></span>
            <span className={`block w-6 h-0.5 bg-gray-300 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0f0f0f] border-t border-gray-800 px-6 py-4">
          <ul className="flex flex-col gap-4 text-gray-300 font-medium">
            <li><a href="#about" onClick={() => setMenuOpen(false)} className="hover:text-[#6C63FF] transition-colors">About</a></li>
            <li><a href="#projects" onClick={() => setMenuOpen(false)} className="hover:text-[#6C63FF] transition-colors">Projects</a></li>
            <li><a href="#skills" onClick={() => setMenuOpen(false)} className="hover:text-[#6C63FF] transition-colors">Skills</a></li>
            <li><a href="#contact" onClick={() => setMenuOpen(false)} className="hover:text-[#6C63FF] transition-colors">Contact</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
}