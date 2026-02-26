import React from "react";
import {
  GraduationCap,
  BookOpen,
  Database,
  Globe,
  Monitor,
  Library,
  Award,
  Lightbulb,
} from "lucide-react";

const Education = () => {
  const focusAreas = [
    {
      title: "Programming Fundamentals",
      icon: <Monitor className="h-6 w-6 text-blue-600" />,
    },
    {
      title: "Database Management",
      icon: <Database className="h-6 w-6 text-blue-600" />,
    },
    {
      title: "Web Development",
      icon: <Globe className="h-6 w-6 text-blue-600" />,
    },
    {
      title: "Computer Applications",
      icon: <BookOpen className="h-6 w-6 text-blue-600" />,
    },
  ];

  return (
    <section id="education" className="py-20 bg-white relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px]"></div>

      {/* Background Decorative Elements */}
      <div className="absolute top-40 right-10 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-slate-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>

      {/* Floating Academic Icons */}
      <div className="absolute top-32 left-20 animate-float opacity-10 hidden lg:block">
        <Library size={64} className="text-slate-500" />
      </div>
      <div className="absolute bottom-32 right-32 animate-pulse opacity-10 hidden md:block">
        <Award size={80} className="text-blue-600" />
      </div>
      <div className="absolute top-1/2 right-10 animate-float animation-delay-4000 opacity-15 hidden xl:block">
        <Lightbulb size={48} className="text-yellow-500" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Education
          </h2>
          <div className="mt-2 h-1 w-20 bg-blue-700 mx-auto rounded-full"></div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 md:p-12 shadow-sm max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-slate-200 pb-8 mb-8">
            <div className="flex items-start">
              <div className="flex-shrink-0 bg-blue-100 p-3 rounded-xl mt-1">
                <GraduationCap className="h-10 w-10 text-blue-700" />
              </div>
              <div className="ml-6">
                <h3 className="text-2xl font-bold text-slate-900">
                  Bachelor of Computer Applications (BCA)
                </h3>
                <p className="text-lg text-blue-700 font-medium mt-1">
                  Medhavi Skill University
                </p>
                <p className="text-slate-500 mt-2">
                  Equipping students with essential skills in IT, programming,
                  and computer systems management.
                </p>
              </div>
            </div>
            {/* Keeping it clean and minimal, without arbitrary dates since not provided */}
          </div>

          <div>
            <h4 className="text-lg font-semibold text-slate-900 mb-6 flex items-center">
              <span className="bg-blue-700 w-1.5 h-6 rounded-full mr-3"></span>
              Key Focus Areas
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {focusAreas.map((area, index) => (
                <div
                  key={index}
                  className="flex items-center bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300 group cursor-default"
                >
                  <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-50 group-hover:border-blue-100">
                    {area.icon}
                  </div>
                  <span className="ml-4 font-medium text-slate-700 group-hover:text-blue-700 transition-colors">
                    {area.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
