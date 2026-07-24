"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { initTextReveal } from "../lib/animations";
import { Send, Award, Briefcase, Headphones, Code2, Heart, Gamepad2, BookOpen } from "lucide-react";
import Link from "next/link";

const MotionLink = motion(Link);

const stats = [
  { icon: Award, label: "Experience", sub: "1 Year Working" },
  { icon: Briefcase, label: "Completed", sub: "20+ Projects" },
  { icon: Headphones, label: "Support", sub: "Online 24/7" },
];

const highlights = [
  { icon: Code2, label: "Clean Code", desc: "Readable, maintainable production-ready code." },
  { icon: Heart, label: "Passion", desc: "I genuinely love building for the web." },
  { icon: Gamepad2, label: "Gaming", desc: "I unwind with games in my free time." },
  { icon: BookOpen, label: "Learning", desc: "Always exploring new tech and ideas." },
];

export default function About() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTimeout(() => initTextReveal(".reveal-about"), 100);
  }, []);

  if (!mounted)
    return <section id="about" className="py-16 px-6 max-w-7xl mx-auto opacity-0" />;

  return (
    <section id="about" className="py-20 px-6 md:px-12 max-w-5xl mx-auto">

      {/* Header */}
      <div className="text-center mb-14">
        <p className="text-xs sm:text-sm font-bold tracking-widest text-gray-400 uppercase mb-3">
          My Introduction
        </p>
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 reveal-about">
          About Me
        </h2>
      </div>

      {/* Stats Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="grid grid-cols-3 gap-4 mb-12"
      >
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -4 }}
              className="relative p-px rounded-2xl overflow-hidden group cursor-default"
            >
              <div className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#e2e8f0_0%,#a855f7_50%,#e2e8f0_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative bg-gray-50 py-6 px-4 rounded-[calc(1rem-1px)] h-full border border-gray-200 shadow-sm text-center space-y-2 z-10">
                <Icon className="text-gray-700 w-6 h-6 mx-auto group-hover:scale-110 transition-transform" />
                <div className="font-bold text-sm uppercase tracking-tight text-gray-900">{stat.label}</div>
                <div className="text-xs text-gray-400 font-medium">{stat.sub}</div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Bio */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="bg-gray-50 border border-gray-100 rounded-3xl p-8 md:p-10 mb-8 space-y-5"
      >
        <h3 className="text-xl font-extrabold text-gray-900">My Journey</h3>
        <p className="text-gray-500 text-sm sm:text-base leading-relaxed reveal-about">
          My journey into programming started with curiosity — I wanted to understand how websites actually worked. I began with HTML and CSS, then fell in love with JavaScript when I realized I could make things interactive and alive on a screen. That spark turned into a deep commitment to becoming a full-stack developer.
        </p>
        <p className="text-gray-500 text-sm sm:text-base leading-relaxed reveal-about">
          Today I work with{" "}
          <span className="font-semibold text-gray-900">React.js, Next.js, Node.js</span> and{" "}
          <span className="font-semibold text-gray-900">MongoDB</span> to build scalable, performant web applications. I enjoy the full picture — from designing intuitive UIs to architecting clean backend APIs. I care deeply about writing maintainable, production-ready code that real users can rely on.
        </p>
        <p className="text-gray-500 text-sm sm:text-base leading-relaxed reveal-about">
          Outside of coding, I enjoy{" "}
          <span className="font-semibold text-gray-900">gaming</span>, which sharpens my problem-solving instincts, and I love exploring new technologies just for the fun of it. I believe the best developers are the ones who stay curious and never stop learning.
        </p>
      </motion.div>

      {/* Highlights Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {highlights.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="flex flex-col items-center text-center gap-3 bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all"
            >
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                <Icon size={20} className="text-gray-700" />
              </div>
              <div>
                <div className="text-sm font-bold text-gray-900">{item.label}</div>
                <div className="text-xs text-gray-400 mt-1 leading-relaxed">{item.desc}</div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex justify-center"
      >
        <MotionLink
          href="/cantoct"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-3 bg-gray-900 text-white px-10 py-4 rounded-2xl font-bold shadow-lg hover:bg-gray-700 transition-colors"
        >
          Contact Me
          <motion.div animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
            <Send size={17} />
          </motion.div>
        </MotionLink>
      </motion.div>

    </section>
  );
}
