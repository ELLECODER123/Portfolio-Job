import React from "react";
import { Target, TrendingUp, Compass, Activity, Rocket } from "lucide-react";

const CareerObjective = () => {
  return (
    <section
      id="objective"
      className="py-20 bg-slate-900 text-white relative overflow-hidden"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      {/* Decorative elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-blue-600 opacity-20 blur-[100px] animate-blob"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-indigo-600 opacity-20 blur-[100px] animate-blob animation-delay-2000"></div>

      {/* Floating Icons */}
      <div className="absolute top-20 left-20 animate-float opacity-10 hidden md:block">
        <Rocket size={48} className="text-blue-300" />
      </div>
      <div className="absolute bottom-20 right-20 animate-pulse opacity-10 hidden lg:block">
        <Activity size={56} className="text-indigo-300" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center space-x-4 mb-8">
            <Target className="h-10 w-10 text-blue-400" />
            <h2 className="text-3xl font-bold sm:text-4xl text-center">
              Career Objective
            </h2>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 md:p-12 rounded-2xl shadow-xl text-center">
            <p className="text-xl md:text-2xl leading-relaxed text-slate-300 font-light italic">
              "To secure an entry-level position in IT, Administration, Office
              Management, Data Handling, Retail Systems, or Technical Support. I
              am highly adaptable and open to working in any department where I
              can utilize my BCA background and problem-solving skills to
              contribute to organizational success, while continuously learning
              and growing alongside the company."
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center group cursor-default">
              <div className="bg-slate-800 p-4 rounded-full mb-4 shadow-sm border border-slate-700 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-2 group-hover:shadow-blue-500/20 group-hover:shadow-lg">
                <Compass className="h-6 w-6 text-blue-400" />
              </div>
              <h4 className="text-lg font-semibold mb-2 group-hover:text-blue-400 transition-colors">
                Adaptable Nature
              </h4>
              <p className="text-slate-400 text-sm">
                Flexible and willing to learn operations across various
                departments.
              </p>
            </div>
            <div className="flex flex-col items-center group cursor-default">
              <div className="bg-slate-800 p-4 rounded-full mb-4 shadow-sm border border-slate-700 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-2 group-hover:shadow-blue-500/20 group-hover:shadow-lg">
                <Target className="h-6 w-6 text-blue-400" />
              </div>
              <h4 className="text-lg font-semibold mb-2 group-hover:text-blue-400 transition-colors">
                Goal-Oriented
              </h4>
              <p className="text-slate-400 text-sm">
                Focused on achieving organizational objectives and personal
                development.
              </p>
            </div>
            <div className="flex flex-col items-center group cursor-default">
              <div className="bg-slate-800 p-4 rounded-full mb-4 shadow-sm border border-slate-700 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-2 group-hover:shadow-blue-500/20 group-hover:shadow-lg">
                <TrendingUp className="h-6 w-6 text-blue-400" />
              </div>
              <h4 className="text-lg font-semibold mb-2 group-hover:text-blue-400 transition-colors">
                Growth Mindset
              </h4>
              <p className="text-slate-400 text-sm">
                Committed to long-term career progression and skillset
                enhancement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerObjective;
