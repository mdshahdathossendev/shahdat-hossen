'use client';
import Link from 'next/link';
import Image from 'next/image';
import Footer from '@/components/Footer';
import { projectsData } from '@/lib/projects';
import { ExternalLink, ArrowLeft, CheckCircle, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';

// Tech logos mapping
const techLogos = {
  "Next.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  "React": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "Tailwind CSS": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  "MongoDB": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  "Framer Motion": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
  "Node.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  "Express.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  "TypeScript": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  "Groq API": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
};

const CustomGithub = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function ProjectDetail() {
  const params = useParams();
  const project = projectsData.find(p => p.id === parseInt(params.id));

  if (!project) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="flex-1 flex items-center justify-center py-20">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Project Not Found</h2>
            <Link href="/projects" className="inline-flex items-center gap-2 text-gray-700 font-semibold hover:text-gray-900 transition-colors">
              <ArrowLeft size={20} />
              Back to Projects
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <main className="flex-1 py-12">
        <div className="max-w-4xl mx-auto px-6">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Back button */}
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-gray-500 font-semibold mb-8 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft size={18} />
              Back to Projects
            </Link>

            {/* Project image */}
            <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden shadow-lg mb-8 bg-gray-100">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-3">
              {project.title}
            </h1>

            {/* Short description */}
            <p className="text-lg text-gray-500 mb-6 leading-relaxed">
              {project.description}
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3 mb-10">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-gray-700 transition-colors"
              >
                <CustomGithub size={18} />
                GitHub
              </a>
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gray-100 text-gray-900 px-6 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors"
              >
                <ExternalLink size={18} />
                Live Demo
              </a>
            </div>

            {/* Divider */}
            <hr className="border-gray-200 mb-10" />

            {/* Long description */}
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">About this project</h2>
              <p className="text-gray-600 leading-relaxed text-base">
                {project.longDescription}
              </p>
            </section>

            {/* Tech stack */}
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Tech Stack</h2>
              <div className="flex flex-wrap gap-3">
                {project.tech.map((tech, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-gray-50 border border-gray-200 px-4 py-2 rounded-xl"
                  >
                    <img
                      src={techLogos[tech] || techLogos["Groq API"]}
                      alt={tech}
                      className="w-6 h-6 object-contain"
                    />
                    <span className="text-sm font-semibold text-gray-800">{tech}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Challenges & Future Plans side by side */}
            <div className="grid md:grid-cols-2 gap-6">

              {/* Challenges */}
              {project.challenges && project.challenges.length > 0 && (
                <section className="bg-gray-50 border border-gray-200 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle size={20} className="text-gray-700" />
                    <h2 className="text-xl font-bold text-gray-900">Challenges</h2>
                  </div>
                  <ul className="space-y-3">
                    {project.challenges.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-gray-600 text-sm leading-relaxed">
                        <span className="mt-1.5 w-2 h-2 rounded-full bg-gray-400 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Future Plans */}
              {project.futurePlans && project.futurePlans.length > 0 && (
                <section className="bg-gray-50 border border-gray-200 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Lightbulb size={20} className="text-gray-700" />
                    <h2 className="text-xl font-bold text-gray-900">Future Plans</h2>
                  </div>
                  <ul className="space-y-3">
                    {project.futurePlans.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-gray-600 text-sm leading-relaxed">
                        <span className="mt-1.5 w-2 h-2 rounded-full bg-gray-400 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

            </div>

          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
