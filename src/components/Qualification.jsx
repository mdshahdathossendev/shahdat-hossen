'use client';

import { GraduationCap, Calendar } from 'lucide-react';

const educationData = [
  {
    title: 'Web Development Course',
    institution: 'Programming Hero',
    year: '2026',
    position: 'left',
  },
  {
    title: 'Diploma in Computer Engineering',
    institution: 'Suhrid AK Polytechnic Institute',
    year: 'RECENT',
    position: 'right',
  },
  {
    title: 'Secondary School Certificate (SSC)',
    institution: 'Suhrid AK College of Science and Technology',
    year: '2019 - 2020',
    position: 'left',
  },
];

export default function Qualification() {
  return (
    <section className="py-20 px-4 bg-white dark:bg-gray-900 transition-colors duration-200">
      <div className="max-w-4xl mx-auto text-center">
        
        {/* Section Header */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-2">
          Qualification
        </h2>
        <p className="text-xs sm:text-sm font-bold tracking-widest text-gray-400 dark:text-gray-400 uppercase mb-10">
          MY EDUCATIONAL JOURNEY
        </p>

        {/* Category Subtitle */}
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-16 text-gray-700 dark:text-gray-200 font-bold tracking-wider text-sm sm:text-base">
          <GraduationCap size={22} className="text-gray-800 dark:text-gray-100" />
          <span>EDUCATION</span>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-3xl mx-auto">
          
          {/* Middle Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-2 bottom-2 w-[2px] bg-gray-200 dark:bg-gray-700" />

          {/* Timeline Items */}
          <div className="space-y-12 sm:space-y-16">
            {educationData.map((item, index) => {
              const isLeft = item.position === 'left';

              return (
                <div key={index} className="relative flex items-center justify-between w-full">
                  
                  {/* Left Side Content */}
                  <div className={`w-[45%] ${isLeft ? 'text-right pr-4 sm:pr-8' : 'invisible'}`}>
                    {isLeft && (
                      <div className="group inline-block transform transition-transform duration-300 hover:-translate-y-1">
                        <h3 className="text-base sm:text-lg font-bold text-gray-800 dark:text-gray-100">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
                          {item.institution}
                        </p>
                        <div className="flex items-center justify-end gap-1.5 text-xs text-gray-400 dark:text-gray-500 mt-2 font-medium">
                          <Calendar size={13} />
                          <span>{item.year}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Middle Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 z-10 flex items-center justify-center">
                    <div className="w-3.5 h-3.5 rounded-full bg-gray-400 dark:bg-gray-500 border-2 border-white dark:border-gray-900 transition-all duration-300 hover:scale-125 hover:bg-gray-700 dark:hover:bg-white" />
                  </div>

                  {/* Right Side Content */}
                  <div className={`w-[45%] ${!isLeft ? 'text-left pl-4 sm:pl-8' : 'invisible'}`}>
                    {!isLeft && (
                      <div className="group inline-block transform transition-transform duration-300 hover:-translate-y-1">
                        <h3 className="text-base sm:text-lg font-bold text-gray-800 dark:text-gray-100">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
                          {item.institution}
                        </p>
                        <div className="flex items-center justify-start gap-1.5 text-xs text-gray-400 dark:text-gray-500 mt-2 font-medium">
                          <Calendar size={13} />
                          <span>{item.year}</span>
                        </div>
                      </div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}