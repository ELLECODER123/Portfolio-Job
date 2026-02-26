import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-slate-900 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-950 px-4 sm:px-6 lg:px-8"></div>

      {/* Subtle top border gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-900 to-transparent"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 flex flex-col items-center">
        <div className="mb-8">
          <span className="text-3xl font-extrabold tracking-tighter text-white hover:text-blue-400 transition-colors duration-300 cursor-pointer">
            DC<span className="text-blue-500">.</span>
          </span>
        </div>

        <div className="flex flex-wrap justify-center gap-6 mb-10 text-sm font-medium text-slate-400">
          <a
            href="#hero"
            className="hover:text-blue-400 hover:-translate-y-0.5 transition-all"
          >
            Home
          </a>
          <a
            href="#education"
            className="hover:text-blue-400 hover:-translate-y-0.5 transition-all"
          >
            Education
          </a>
          <a
            href="#skills"
            className="hover:text-blue-400 hover:-translate-y-0.5 transition-all"
          >
            Skills
          </a>
          <a
            href="#experience"
            className="hover:text-blue-400 hover:-translate-y-0.5 transition-all"
          >
            Experience
          </a>
        </div>

        <div className="w-full h-px bg-slate-800 mb-8 max-w-2xl mx-auto"></div>

        <div className="text-slate-500 text-sm text-center flex flex-col md:flex-row items-center justify-center space-y-2 md:space-y-0 md:space-x-4">
          <span>&copy; {currentYear} Divyash Chandra Chettri.</span>
          <span className="hidden md:inline text-slate-700">|</span>
          <span>All rights reserved.</span>
        </div>
      </div>

      {/* Decorative bottom glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-4 bg-blue-600 opacity-20 blur-2xl"></div>
    </footer>
  );
};

export default Footer;
