'use client';

import { LayoutGrid, Database, Wrench, CheckCircle2 } from 'lucide-react';

const skillsData = [
  {
    category: 'Frontend',
    icon: LayoutGrid,
    color: 'text-blue-500',
    bgColor: 'bg-blue-50 dark:bg-blue-950/40',
    // Gradient for Frontend
    gradientStyle: 'conic-gradient(from 0deg, #3b82f6, #6366f1, #06b6d4, #3b82f6)',
    skills: [
      { name: 'HTML5', level: 'EXPERT' },
      { name: 'NextJS', level: 'EXPERT' },
      { name: 'CSS3', level: 'EXPERT' },
      { name: 'Tailwind Css', level: 'INTERMEDIATE' },
      { name: 'JavaScript', level: 'EXPERT' },
      { name: 'ReactJS', level: 'EXPERT' },
    ],
  },
  {
    category: 'Backend',
    icon: Database,
    color: 'text-purple-500',
    bgColor: 'bg-purple-50 dark:bg-purple-950/40',
    // Gradient for Backend
    gradientStyle: 'conic-gradient(from 0deg, #a855f7, #ec4899, #8b5cf6, #a855f7)',
    skills: [
      { name: 'NodeJS', level: 'EXPERT' },
      { name: 'ExpressJS', level: 'EXPERT' },
      { name: 'MongoDB', level: 'EXPERT' },
    ],
  },
  {
    category: 'Tools',
    icon: Wrench,
    color: 'text-orange-500',
    bgColor: 'bg-orange-50 dark:bg-orange-950/40',
    // Gradient for Tools
    gradientStyle: 'conic-gradient(from 0deg, #f97316, #f59e0b, #eab308, #f97316)',
    skills: [
      { name: 'Git', level: 'ADVANCED' },
      { name: 'GitHub', level: 'ADVANCED' },
      { name: 'VS Code', level: 'EXPERT' },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-16 px-4 bg-white dark:bg-gray-900 transition-colors duration-200">
      <div className="max-w-6xl mx-auto text-center">
        
        {/* Title Section */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-2">
          Skills
        </h2>
        <p className="text-xs sm:text-sm font-bold tracking-widest text-gray-400 dark:text-gray-400 uppercase mb-12">
          MY TECHNICAL LEVEL
        </p>

        {/* Grid Container (items-stretch ensures equal height) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {skillsData.map((group, index) => {
            const Icon = group.icon;
            return (
              <div
                key={index}
                className="relative p-[2px] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col h-full"
              >
                {/* 1. Rotated Conic Gradient Container for Border Effect */}
                <div className="absolute inset-[-100%] flex items-center justify-center">
                  <div
                    className="w-[200%] h-[200%] animate-gradient-border opacity-70 group-hover:opacity-100 transition-opacity"
                    style={{ background: group.gradientStyle }}
                  />
                </div>

                {/* 2. Inner Main Box */}
                <div className="relative h-full w-full bg-white dark:bg-gray-800/95 backdrop-blur-xl p-6 sm:p-8 rounded-[22px] flex flex-col justify-between z-10">
                  <div>
                    {/* Header */}
                    <div className="flex items-center gap-3 mb-6">
                      <div className={`p-2.5 rounded-xl ${group.bgColor} ${group.color}`}>
                        <Icon size={24} />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {group.category}
                      </h3>
                    </div>

                    {/* Skill List */}
                    <div className="grid grid-cols-2 gap-3">
                      {group.skills.map((skill, sIdx) => (
                        <div
                          key={sIdx}
                          className="flex items-center gap-2.5 p-3 rounded-2xl bg-gray-50 dark:bg-gray-700/40 border border-gray-100 dark:border-gray-700/60 hover:border-gray-300 dark:hover:border-gray-600 transition-colors"
                        >
                          <CheckCircle2 size={18} className={`${group.color} shrink-0`} />
                          <div className="text-left overflow-hidden">
                            <h4 className="text-sm font-bold text-gray-800 dark:text-gray-100 truncate">
                              {skill.name}
                            </h4>
                            <span className="text-[10px] font-bold text-gray-400 dark:text-gray-400 tracking-wider block uppercase">
                              {skill.level}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Empty Bottom Space for Alignment */}
                  <div className="mt-4" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}