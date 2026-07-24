'use client';

const techStack = [
  { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
  { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
  { name: 'Firebase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
  { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
  { name: 'Redux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg' },
  { name: 'Shadcn UI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
];

// Each icon gets a slightly different float delay and duration so they feel independent
const floatVariants = [
  { duration: '3s',   delay: '0s' },
  { duration: '3.4s', delay: '0.3s' },
  { duration: '2.8s', delay: '0.6s' },
  { duration: '3.2s', delay: '0.9s' },
  { duration: '3.6s', delay: '0.2s' },
  { duration: '2.9s', delay: '0.5s' },
  { duration: '3.3s', delay: '0.8s' },
  { duration: '3.1s', delay: '0.4s' },
  { duration: '3.5s', delay: '0.7s' },
  { duration: '2.7s', delay: '1.0s' },
  { duration: '3.0s', delay: '0.1s' },
  { duration: '3.4s', delay: '0.6s' },
  { duration: '2.8s', delay: '0.3s' },
  { duration: '3.2s', delay: '0.9s' },
  { duration: '3.6s', delay: '0.5s' },
];

export default function Technologies() {
  return (
    <section className="py-16 px-4 bg-white transition-colors duration-200">
      <div className="max-w-6xl mx-auto text-center">

        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-2">
          Technologies
        </h2>
        <p className="text-xs sm:text-sm font-bold tracking-widest text-gray-400 uppercase mb-12">
          MY TECH STACK
        </p>

        {/* Icons Grid */}
        <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 max-w-4xl mx-auto">
          {techStack.map((tech, index) => {
            const v = floatVariants[index % floatVariants.length];
            return (
              <div
                key={index}
                style={{
                  animationDuration: v.duration,
                  animationDelay: v.delay,
                }}
                className="group relative w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl flex items-center justify-center p-3 sm:p-4 cursor-pointer animate-float"
              >
                {/* hover glow */}
                <div className="absolute inset-0 rounded-2xl sm:rounded-3xl bg-gradient-to-tr from-gray-200/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Icon */}
                <img
                  src={tech.icon}
                  alt={tech.name}
                  className="w-full h-full object-contain filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 ease-out z-10"
                />

                {/* Tooltip */}
                <span className="absolute -bottom-9 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-y-1 group-hover:translate-y-0 text-[11px] font-semibold text-gray-700 bg-gray-100 border border-gray-200 px-2 py-0.5 rounded-md shadow-sm pointer-events-none whitespace-nowrap z-20">
                  {tech.name}
                </span>
              </div>
            );
          })}
        </div>

      </div>

      <style>{`
        @keyframes float {
          0%   { transform: translateY(0px); }
          50%  { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        .animate-float {
          animation-name: float;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
      `}</style>
    </section>
  );
}
