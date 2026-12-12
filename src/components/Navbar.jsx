import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <a href="#home" className="text-2xl font-extrabold text-slate-900">
          Tinkro<span className="text-blue-600">Labs</span>
        </a>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl text-slate-800 focus:outline-none"
          aria-label="Toggle Menu"
        >
          {isOpen ? "✕" : "☰"}
        </button>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8 font-medium text-slate-700">
          <a href="#home" className="hover:text-blue-600 transition">Home</a>
          <a href="#products" className="hover:text-blue-600 transition">Products</a>
          <a href="#about" className="hover:text-blue-600 transition">About Us</a>
          <a
            href="#contact"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Contact
          </a>
        </nav>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <nav className="md:hidden bg-white border-b border-slate-200 px-5 py-4 flex flex-col gap-4 font-medium text-slate-700">
          <a href="#home" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#products" onClick={() => setIsOpen(false)}>Products</a>
          <a href="#about" onClick={() => setIsOpen(false)}>About Us</a>
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="bg-blue-600 text-white text-center py-2 rounded-lg"
          >
            Contact
          </a>
        </nav>
      )}
    </header>
  );
}
