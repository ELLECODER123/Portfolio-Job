import React from "react";
import {
  Briefcase,
  Monitor,
  Library,
  Network,
  Server,
  Settings,
  Cpu,
} from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Academic Projects",
      description:
        "Hands-on experience with academic projects focusing on computer applications, database management, and programming fundamentals.",
      icon: <Library className="h-6 w-6 text-white" />,
    },
    {
      title: "Personal Web Projects",
      description:
        "Applied HTML, CSS, and structural design concepts to create personal web portfolio and practical web-based tasks.",
      icon: <Monitor className="h-6 w-6 text-white" />,
    },
    {
      title: "Business & Technical Exposure",
      description:
        "Gained practical understanding of business operations, administrative workflows, and technical problem-solving scenarios.",
      icon: <Briefcase className="h-6 w-6 text-white" />,
    },
    {
      title: "Cyber Café Setup Knowledge",
      description:
        "Familiarity with hardware setup, networking basics, system configuration, and software installation processes.",
      icon: <Network className="h-6 w-6 text-white" />,
    },
  ];

  return (
    <section
      id="experience"
      className="py-20 bg-white relative overflow-hidden"
    >
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-blob"></div>
      <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-blue-50 rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-blob animation-delay-4000"></div>

      {/* Floating Decorative Icons */}
      <div className="absolute top-20 right-10 animate-float opacity-10 hidden lg:block">
        <Server size={48} className="text-slate-600" />
      </div>
      <div className="absolute bottom-40 left-10 animate-spin-slow opacity-15 hidden md:block">
        <Settings
          size={64}
          className="text-blue-200"
          style={{ animationDuration: "15s" }}
        />
      </div>
      <div className="absolute top-1/3 left-1/2 animate-pulse opacity-10 hidden xl:block">
        <Cpu size={32} className="text-indigo-400" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/3">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Practical Exposure
            </h2>
            <div className="mt-2 h-1 w-20 bg-blue-700 rounded-full mb-6"></div>
            <p className="text-lg text-slate-600 mb-6">
              Combining academic knowledge with practical technical exposure to
              deliver highly effective administrative and IT support.
            </p>
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <p className="text-slate-700 italic font-medium">
                "Driven to utilize foundational IT skills and administrative
                capabilities to add value in a dynamic organizational
                environment."
              </p>
            </div>
          </div>

          <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-md transition-all duration-300 group"
              >
                <div className="bg-blue-700 w-12 h-12 rounded-lg flex items-center justify-center mb-4 shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1">
                  {exp.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors">
                  {exp.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
