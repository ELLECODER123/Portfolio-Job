import React from "react";
import {
  Download,
  Mail,
  Code,
  Cpu,
  Monitor,
  Terminal,
  Keyboard,
  Cloud,
} from "lucide-react";

const Hero = () => {
  return (
    <section
      id="hero"
      className="pt-32 pb-20 md:pt-40 md:pb-28 bg-slate-50 relative overflow-hidden"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      {/* Animated Background blobs */}
      <div className="absolute top-0 -left-4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-96 h-96 bg-indigo-400 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-blob animation-delay-4000"></div>

      {/* Floating decorative icons */}
      <div className="absolute top-1/4 left-1/4 animate-float opacity-30 hidden md:block">
        <Code size={48} className="text-blue-600" />
      </div>
      <div className="absolute bottom-1/4 right-1/4 animate-float animation-delay-2000 opacity-30 hidden md:block">
        <Cpu size={56} className="text-slate-600" />
      </div>
      <div className="absolute top-1/3 right-1/3 animate-float animation-delay-4000 opacity-20 hidden lg:block">
        <Monitor size={40} className="text-blue-800" />
      </div>

      {/* Additional New Floating Icons */}
      <div className="absolute top-20 right-20 animate-pulse opacity-20 hidden xl:block">
        <Terminal size={32} className="text-indigo-600" />
      </div>
      <div className="absolute bottom-40 left-10 animate-float animation-delay-2000 opacity-20 hidden xl:block">
        <Keyboard size={48} className="text-slate-500" />
      </div>
      <div className="absolute top-1/2 left-8 animate-float opacity-10 hidden lg:block">
        <Cloud size={64} className="text-blue-400" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8">
          {/* Text Column */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-10 lg:w-3/5 w-full">
            <div className="space-y-6 max-w-4xl">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-semibold tracking-wide uppercase mb-4 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-blue-600 mr-2 animate-pulse"></span>
                Available for hire
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Hi, I'm{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-indigo-600 to-blue-500">
                  Divyash Chandra
                </span>
              </h1>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-700 tracking-wide">
                BCA Graduate &{" "}
                <span className="text-blue-600">IT Professional</span>
              </h2>
            </div>

            <div className="max-w-2xl bg-white/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-white/50">
              <p className="text-base md:text-lg text-slate-700 leading-relaxed font-medium">
                Combining strong computer knowledge with exceptional
                problem-solving abilities. Driven to deliver value in IT
                support, administration, and business operations.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-5 pt-4 w-full sm:w-auto">
              {/* 
                  USER INSTRUCTION: 
                  Place your actual resume PDF in the "public" folder.
                  Ensure it is named exactly "resume.pdf".
              */}
              <a
                href="/resume.pdf"
                download="Divyash_Chettri_Resume.pdf"
                className="group relative inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-xl text-white bg-slate-900 hover:bg-black shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden w-full sm:w-auto"
              >
                <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black"></span>
                <span className="relative flex items-center">
                  <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                  Download Resume
                </span>
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center justify-center px-8 py-4 border border-slate-300 text-lg font-bold rounded-xl text-slate-700 bg-white hover:bg-slate-50 hover:border-blue-500 hover:text-blue-700 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto"
              >
                <Mail className="mr-2 h-5 w-5 group-hover:text-blue-600 transition-colors" />
                Let's Talk
              </a>
            </div>
          </div>

          {/* Image Column */}
          <div className="lg:w-2/5 w-full flex justify-center lg:justify-end relative pb-8 lg:pb-0">
            {/* Decorative background behind image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-200 to-indigo-100 rounded-full blur-3xl opacity-50 scale-110"></div>

            <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px] rounded-full border-8 border-white shadow-2xl overflow-hidden bg-slate-200 shrink-0 group z-10 xl:mr-8">
              {/* 
                  USER INSTRUCTION: 
                  Replace the src below with the path to your actual photo.
                  For example, place your photo "profile.jpg" in the "public" folder,
                  and change src="" to src="/profile.jpg"
              */}
              <img
                src="/profile.jpg"
                alt="Divyash Chandra Chettri Profile"
                className="w-full h-full object-cover object-top contrast-[1.05] saturate-[1.15] brightness-[1.02] drop-shadow-sm group-hover:scale-105 group-hover:contrast-[1.10] group-hover:saturate-[1.25] transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
