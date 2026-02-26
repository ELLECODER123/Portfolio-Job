import React from "react";
import {
  Laptop,
  FileText,
  Users,
  Code,
  Mail,
  HardDrive,
  Phone,
  HelpCircle,
  Monitor,
} from "lucide-react";

const Skills = () => {
  const categories = [
    {
      title: "Technical Skills",
      icon: <Laptop className="h-6 w-6 text-white" />,
      color: "bg-blue-700",
      skills: [
        {
          name: "MS Office (Word, Excel, PowerPoint)",
          icon: <FileText className="h-4 w-4 text-slate-400" />,
        },
        {
          name: "Basic Programming (JS, HTML, CSS)",
          icon: <Code className="h-4 w-4 text-slate-400" />,
        },
        {
          name: "Computer Troubleshooting",
          icon: <HardDrive className="h-4 w-4 text-slate-400" />,
        },
        {
          name: "Internet & Email Management",
          icon: <Mail className="h-4 w-4 text-slate-400" />,
        },
        {
          name: "Data Entry",
          icon: <Laptop className="h-4 w-4 text-slate-400" />,
        },
      ],
    },
    {
      title: "Administrative Skills",
      icon: <FileText className="h-6 w-6 text-slate-900" />,
      color: "bg-slate-200",
      skills: [
        {
          name: "Documentation Handling",
          icon: <FileText className="h-4 w-4 text-slate-400" />,
        },
        {
          name: "Record Maintenance",
          icon: <FileText className="h-4 w-4 text-slate-400" />,
        },
        {
          name: "Customer Support",
          icon: <Phone className="h-4 w-4 text-slate-400" />,
        },
        {
          name: "Billing & Basic Accounting",
          icon: <FileText className="h-4 w-4 text-slate-400" />,
        },
      ],
    },
    {
      title: "Soft Skills",
      icon: <Users className="h-6 w-6 text-white" />,
      color: "bg-slate-800",
      skills: [
        {
          name: "Communication",
          icon: <Users className="h-4 w-4 text-slate-400" />,
        },
        {
          name: "Teamwork",
          icon: <Users className="h-4 w-4 text-slate-400" />,
        },
        {
          name: "Adaptability",
          icon: <Users className="h-4 w-4 text-slate-400" />,
        },
        {
          name: "Quick Learner",
          icon: <HelpCircle className="h-4 w-4 text-slate-400" />,
        },
        {
          name: "Problem Solving",
          icon: <HelpCircle className="h-4 w-4 text-slate-400" />,
        },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute -left-40 bottom-20 w-96 h-96 bg-indigo-200/50 rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-blob"></div>
      <div className="absolute top-20 -right-20 w-80 h-80 bg-blue-200/50 rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-blob animation-delay-2000"></div>

      {/* Floating Icons */}
      <div className="absolute top-40 right-40 animate-pulse opacity-15 hidden xl:block">
        <Monitor size={48} className="text-blue-500" />
      </div>
      <div className="absolute bottom-40 left-40 animate-float opacity-10 hidden lg:block">
        <Users size={64} className="text-slate-400" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Professional Skills
          </h2>
          <div className="mt-2 h-1 w-20 bg-blue-700 mx-auto rounded-full"></div>
          <p className="mt-4 text-lg text-slate-600">
            A comprehensive set of technical and administrative skills ready for
            the professional workplace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, idx) => (
            <div
              key={idx}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-white/40 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group"
            >
              {/* Top Accent Bar */}
              <div
                className={`absolute top-0 left-0 w-full h-2 ${category.color} origin-left transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out`}
              ></div>

              <div className="flex items-center mb-6 mt-2">
                <div
                  className={`p-3 rounded-xl ${category.color} ${category.color === "bg-slate-200" ? "" : "shadow-md"} mr-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}
                >
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  {category.title}
                </h3>
              </div>

              <ul className="space-y-4">
                {category.skills.map((skill, sIdx) => (
                  <li
                    key={sIdx}
                    className="flex items-center text-slate-700 font-medium group/item hover:text-blue-700 transition-colors duration-200"
                  >
                    <span className="bg-slate-50 p-1.5 rounded-full mr-3 border border-slate-100 transition-transform duration-300 group-hover/item:scale-110 group-hover/item:bg-blue-100">
                      {skill.icon}
                    </span>
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
