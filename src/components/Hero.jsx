"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { initTextReveal } from "../lib/animations";
import { Send, Mouse, BadgeCheck, Briefcase, CircleCheck, Download } from "lucide-react";
import Image from "next/image";
import image_1 from "../app/assets/1000055465.png";
import image_2 from "../app/assets/1000055466.png";

const Linkedin = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Github = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Whatsapp = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.52 3.48A11.8 11.8 0 0 0 12.02 0C5.5 0 .21 5.29.21 11.81c0 2.08.54 4.1 1.57 5.88L0 24l6.44-1.7a11.83 11.83 0 0 0 5.58 1.4h.01c6.51 0 11.8-5.29 11.8-11.8 0-3.15-1.22-6.09-3.44-8.32zm-8.5 18.63h-.01a9.8 9.8 0 0 1-5-1.36l-.36-.22-3.83 1.01 1.03-3.73-.24-.38a9.8 9.8 0 0 1-1.5-5.17c0-5.42 4.42-9.83 9.84-9.83 2.62 0 5.08 1.02 6.93 2.87a9.78 9.78 0 0 1 2.9 6.94c0 5.42-4.42 9.83-9.83 9.83zm5.39-7.33c-.3-.15-1.78-.88-2.05-.98-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.48-1.74-1.65-2.04-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.08-.15-.67-1.6-.92-2.19-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.01-1.04 2.45 0 1.44 1.06 2.84 1.21 3.04.15.2 2.13 3.26 5.16 4.56.72.31 1.28.49 1.72.63.72.23 1.38.2 1.9.12.58-.09 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.07-.13-.27-.2-.57-.35z" />
  </svg>
);

const roles = ["Web Developer", "Problem Solver", "Web Designer", "Full Stack Developer"];

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgIndex, setImgIndex] = useState(0);
  const profileImages = [image_1, image_2];

  useEffect(() => {
    setMounted(true);
    initTextReveal(".reveal-about");
    const roleInterval = setInterval(() => setRoleIndex((prev) => (prev + 1) % roles.length), 3000);
    const imgInterval = setInterval(() => setImgIndex((prev) => (prev + 1) % profileImages.length), 5000);
    return () => { clearInterval(roleInterval); clearInterval(imgInterval); };
  }, [profileImages.length]);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  if (!mounted) return <section id="home" className="w-full bg-white opacity-0 min-h-screen" />;

  return (
    <section id="home" className="w-full bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-12 pt-24 md:pt-32 pb-16 flex flex-col md:flex-row items-center gap-10 md:gap-12 relative">

        {/* Left Social Icons — desktop only */}
        <div className="hidden md:flex flex-col gap-6 absolute left-0 top-1/2 -translate-y-1/2">
          {[
            { Icon: Linkedin, href: "https://www.linkedin.com/in/shahdat-hossen/" },
            { Icon: Whatsapp, href: "https://wa.me/01937008534" },
            { Icon: Github, href: "https://github.com/mdshahdathossendev" },
          ].map(({ Icon, href }, i) => (
            <motion.a key={i} href={href} target="_blank" rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }} whileHover={{ scale: 1.2, x: 5 }}
              className="text-gray-400 hover:text-gray-900 transition-colors"
            >
              <Icon size={22} />
            </motion.a>
          ))}
        </div>

        {/* Text Content */}
        <div className="flex-1 space-y-6 md:pl-14 text-center md:text-left">
          <div className="space-y-3">
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="text-sm font-medium text-gray-400 uppercase tracking-[0.2em]">
              Hey, I&apos;m
            </motion.p>

            <h1 className="text-4xl sm:text-5xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              Shahdat Hossen
            </h1>

            <div className="text-xl sm:text-2xl font-bold text-gray-500 flex items-center gap-2 justify-center md:justify-start">
              <span className="whitespace-nowrap">I am a</span>
              <div className="relative h-[1.5em] w-56 sm:w-64 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span key={roles[roleIndex]}
                    initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 text-gray-900 font-extrabold whitespace-nowrap flex items-center"
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
              className="text-gray-500 text-sm sm:text-base leading-relaxed font-medium">
              <p>🚀 Turning ideas into Stunning Websites 💻</p>
              <p>Available for projects and collaborations ☀️</p>
            </motion.div>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={scrollToContact}
              className="bg-gray-900 text-white px-8 py-3.5 rounded-xl font-bold flex items-center gap-3 shadow-lg hover:bg-gray-700 transition-colors">
              Say Hello
              <motion.div animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                <Send size={18} />
              </motion.div>
            </motion.button>

            <motion.a href="/resume.pdf" download="MD SHAHDAT HOSSEN-Resume.pdf"
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="bg-white text-gray-900 border-2 border-gray-900 px-8 py-3.5 rounded-xl font-bold flex items-center gap-3 shadow-lg hover:bg-gray-900 hover:text-white transition-colors">
              Download Resume
              <Download size={18} />
            </motion.a>
          </div>

          {/* Scroll Down — hidden on mobile */}
          <button onClick={scrollToAbout}
            className="hidden md:flex items-center gap-3 text-gray-400 text-[10px] uppercase tracking-[0.3em] font-bold hover:text-gray-900 transition-colors group pt-6">
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
              <Mouse size={16} />
            </motion.div>
            Scroll Down
            <span className="w-12 h-px bg-gray-200 group-hover:w-20 group-hover:bg-gray-900 transition-all" />
          </button>

          {/* Mobile Social Icons */}
          <div className="flex md:hidden items-center justify-center gap-6 pt-2">
            {[
              { Icon: Linkedin, href: "https://www.linkedin.com/in/shahdat-hossen/" },
              { Icon: Whatsapp, href: "https://wa.me/01937008534" },
              { Icon: Github, href: "https://github.com/mdshahdathossendev" },
            ].map(({ Icon, href }, i) => (
              <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-900 transition-colors">
                <Icon size={22} />
              </a>
            ))}
          </div>
        </div>

        {/* Profile Image */}
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center w-full md:w-auto">

          <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 group">
            <motion.div
              animate={{ rotate: 360, borderRadius: ["30% 70% 70% 30% / 30% 30% 70% 70%", "70% 30% 30% 70% / 70% 70% 30% 30%", "30% 70% 70% 30% / 30% 30% 70% 70%"] }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gray-100 scale-110"
            />
            <motion.div
              animate={{ borderRadius: ["30% 70% 70% 30% / 30% 30% 70% 70%", "58% 42% 75% 25% / 76% 46% 54% 24%", "50% 50% 33% 67% / 55% 27% 73% 45%", "33% 67% 58% 42% / 63% 68% 32% 37%", "30% 70% 70% 30% / 30% 30% 70% 70%"] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 w-full h-full overflow-hidden shadow-2xl border-4 border-white"
            >
              <AnimatePresence mode="wait">
                <motion.div key={imgIndex} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }} className="w-full h-full relative">
                  <Image src={profileImages[imgIndex]} alt="Shahdat Hossen" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Stat cards */}
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-2 sm:right-0 bg-white p-3 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-2 z-20">
              <BadgeCheck size={18} className="text-blue-500 shrink-0" />
              <div>
                <div className="text-base font-black text-gray-900">120</div>
                <div className="text-[9px] uppercase font-bold tracking-wider text-gray-500">Problem<br />Solving</div>
              </div>
            </motion.div>

            <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-1/4 -left-4 sm:-left-6 bg-white p-3 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-2 z-20">
              <Briefcase size={18} className="text-orange-500 shrink-0" />
              <div>
                <div className="text-base font-black text-gray-900">1</div>
                <div className="text-[9px] uppercase font-bold tracking-wider text-gray-500">Year<br />Experience</div>
              </div>
            </motion.div>

            <motion.div animate={{ x: [0, -10, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-6 -right-2 sm:right-0 bg-white p-3 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-2 z-20">
              <CircleCheck size={18} className="text-green-500 shrink-0" />
              <div>
                <div className="text-base font-black text-gray-900">20</div>
                <div className="text-[9px] uppercase font-bold tracking-wider text-gray-500">Projects<br />Completed</div>
              </div>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
