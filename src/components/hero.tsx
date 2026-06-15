"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MagneticButton } from "./magnetic-button";

const headingText = "Your gateway to endless e-learning opportunities.";
const headingWords = headingText.split(" ");

const logos = [
  { icon: "ri-bubble-chart-line", name: "Kinetic", font: "font-serif" },
  { icon: "ri-leaf-line", name: "Grasshopper", font: "font-sans" },
  { icon: "ri-box-3-line", name: "EdgeKart", font: "font-sans" },
  { icon: "ri-link", name: "Stroupe", font: "font-sans tracking-tighter" },
  { icon: "ri-asterisk", name: "Alexun", font: "font-sans" },
];

export const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-white pt-20 pb-24 sm:pt-24 sm:pb-32 flex flex-col items-center justify-center">
      {/* Subtle animated background grid */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"
      ></motion.div>
      
      {/* Decorative Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-100/50 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
      
      <div className="relative z-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8 mx-auto flex flex-col items-center text-center">
        {/* Floating Elements (Hidden on small mobile) */}
        <motion.div
          className="hidden md:flex absolute top-[5%] left-[2%] xl:left-[-5%] bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-zinc-100 items-center gap-3 z-20 cursor-pointer"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.05, y: -5, transition: { duration: 0.2 } }}
        >
          <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
            <i className="ri-medal-line text-xl"></i>
          </div>
          <div className="text-left">
            <p className="text-sm font-bold text-black">Course Completed</p>
            <p className="text-xs text-zinc-500">Just now</p>
          </div>
        </motion.div>

        <motion.div
          className="hidden md:flex absolute top-[15%] right-[2%] xl:right-[-5%] bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-zinc-100 items-center gap-3 z-20 cursor-pointer"
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          whileHover={{ scale: 1.05, y: 5, transition: { duration: 0.2 } }}
        >
          <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
            <i className="ri-code-s-slash-line text-xl"></i>
          </div>
          <div className="text-left">
            <p className="text-sm font-bold text-black">Skill Mastered</p>
            <p className="text-xs text-zinc-500">React JS</p>
          </div>
        </motion.div>

        <motion.div
          className="hidden md:flex absolute top-[35%] left-[5%] xl:left-[0%] bg-white/80 backdrop-blur-md rounded-2xl p-3 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-zinc-100 items-center gap-2 z-20 cursor-pointer"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
        >
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full bg-red-50 border-2 border-white flex items-center justify-center text-red-500"><i className="ri-vidicon-line text-xs"></i></div>
            <div className="w-8 h-8 rounded-full bg-zinc-100 border-2 border-white flex items-center justify-center text-zinc-500"><i className="ri-user-3-line text-xs"></i></div>
          </div>
          <div className="text-left pr-2">
            <p className="text-xs font-semibold text-black">Live Class</p>
            <p className="text-[10px] text-zinc-500">Starting soon</p>
          </div>
        </motion.div>

        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 sm:mb-8 inline-flex items-center gap-2 rounded-full bg-slate-50 px-3 py-1.5 text-xs sm:text-sm font-medium text-indigo-700 ring-1 ring-inset ring-indigo-200/50">
          Over 50,000+ active learners this month
        </motion.div>

        {/* Main Heading with Staggered Word Reveal */}
        <h1 className="max-w-5xl text-4xl sm:text-5xl lg:text-[4rem] font-extrabold tracking-tight text-black leading-[1.1] md:leading-[1.1] flex flex-wrap justify-center">
          {headingWords.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`inline-block mr-2 sm:mr-3 lg:mr-4 mb-2 ${
                word.toLowerCase() === "e-learning" 
                  ? "text-indigo-700" 
                  : ""
              }`}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: headingWords.length * 0.1 }}
          className="mt-6 sm:mt-8 max-w-2xl text-base sm:text-xl text-zinc-600 leading-relaxed px-4"
        >
          Onexa helps students and professionals discover courses, master new skills, and unlock their full potential — all in one flexible learning platform.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: (headingWords.length * 0.1) + 0.1 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 w-full px-4"
        >
          <MagneticButton>
            <Link
              href="#"
              className="group relative flex h-12 sm:h-14 items-center justify-center gap-2 rounded-full bg-indigo-700 px-8 text-sm font-semibold text-white transition-all hover:scale-105 active:scale-95 w-full sm:w-auto shadow-lg shadow-indigo-700/20"
            >
              Get Started
              <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
            </Link>
          </MagneticButton>
          <MagneticButton>
            <Link
              href="#"
              className="group flex h-12 sm:h-14 items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-8 text-sm font-semibold text-black transition-all hover:bg-zinc-50 hover:border-zinc-300 hover:shadow-sm w-full sm:w-auto"
            >
              Explore Courses
            </Link>
          </MagneticButton>
        </motion.div>

        {/* Ratings / Social Proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: (headingWords.length * 0.1) + 0.3 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm text-zinc-500"
        >
          <div className="flex items-center gap-1 text-black">
            <i className="ri-star-fill text-yellow-400"></i>
            <i className="ri-star-fill text-yellow-400"></i>
            <i className="ri-star-fill text-yellow-400"></i>
            <i className="ri-star-fill text-yellow-400"></i>
            <i className="ri-star-fill text-yellow-400"></i>
          </div>
          <span className="hidden sm:block w-px h-4 bg-zinc-300"></span>
          <p>Innovative AI solution 2025 by <span className="font-semibold text-black">Gartner</span>.</p>
        </motion.div>

        {/* Bottom Cards Area (Image + Quote) */}
        <div className="mt-16 sm:mt-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-6 px-2 sm:px-0">
          {/* Left Card: Main Visual */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5, scale: 0.99 }}
            transition={{ duration: 0.5, delay: (headingWords.length * 0.1) + 0.2 }}
            className="lg:col-span-8 bg-zinc-100 rounded-3xl overflow-hidden relative min-h-[350px] sm:min-h-[400px] flex items-end border border-zinc-200 shadow-xl shadow-black/5 cursor-pointer group"
          >
            <div className="absolute top-0 left-0 p-6 sm:p-8 z-10 w-full text-left">
              <h3 className="text-xl sm:text-2xl font-bold text-black mb-2">Unlock interactive learning.</h3>
              <p className="text-zinc-600 max-w-sm text-sm sm:text-base">Bring courses, mentors, and progress tracking into one connected platform.</p>
            </div>
            {/* Animated Gradient Background inside card */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-tr from-blue-100/50 via-transparent to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            ></motion.div>
            
            {/* Placeholder for the image */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-200/50 to-transparent flex items-center justify-center">
              <i className="ri-image-2-line text-5xl sm:text-6xl text-zinc-300 group-hover:scale-110 group-hover:text-zinc-400 transition-all duration-500"></i>
            </div>
          </motion.div>

          {/* Right Card: Testimonial */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5, scale: 0.99 }}
            transition={{ duration: 0.5, delay: (headingWords.length * 0.1) + 0.3 }}
            className="lg:col-span-4 bg-[#7A98B8] rounded-3xl p-6 sm:p-8 flex flex-col justify-between text-left min-h-[300px] sm:min-h-[400px] shadow-xl shadow-[#7A98B8]/20 cursor-pointer relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
            
            <div className="text-[#E5FF7D] text-5xl sm:text-6xl leading-none font-serif relative z-10">&quot;</div>
            <div className="relative z-10">
              <p className="text-white text-lg sm:text-xl font-medium leading-relaxed mb-6 sm:mb-8">
                Onexa transformed our curriculum delivery and finally gave our students a shared platform for interactive learning.
              </p>
              <div>
                <p className="text-white font-semibold">Emma Clark</p>
                <p className="text-white/80 text-xs sm:text-sm">Head of Operations, Klea</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Logo Cloud / Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: (headingWords.length * 0.1) + 0.5 }}
          className="mt-16 sm:mt-24 w-full relative overflow-hidden"
        >
          {/* Fading edges for marquee */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
          
          <div className="flex whitespace-nowrap overflow-hidden pt-8 border-t border-zinc-200">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
              className="flex items-center gap-12 sm:gap-20 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500 w-max"
            >
              {[...logos, ...logos, ...logos, ...logos].map((logo, idx) => (
                <div key={idx} className={`flex items-center gap-2 text-xl sm:text-2xl font-bold ${logo.font}`}>
                  <i className={logo.icon}></i>{logo.name}
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
