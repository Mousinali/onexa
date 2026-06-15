"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticButton } from "./magnetic-button";

const NavItem = ({ title, children, fullWidth }: { title: string; children?: React.ReactNode; fullWidth?: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`${fullWidth ? "static" : "relative"} group`}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <Link href="#" className="relative flex items-center gap-1 px-4 py-2 text-sm font-medium text-zinc-600 transition-colors group-hover:text-black z-[60]">
        {title}
        {children && (
          <i className={`ri-arrow-down-s-line transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}></i>
        )}
        {/* Animated Pill Background */}
        <div className="absolute inset-0 bg-zinc-100/80 rounded-full scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 ease-out -z-10"></div>
      </Link>

      <AnimatePresence>
        {isOpen && children && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className={`absolute ${fullWidth ? "left-0 right-0 top-[80px]" : "left-1/2 -translate-x-1/2 top-full pt-4"} z-50`}
          >
            {/* Invisible bridge to keep hover state active */}
            <div className="absolute top-[-20px] left-0 right-0 h-[20px] bg-transparent"></div>
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-zinc-200/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-0.5 text-3xl font-extrabold tracking-tight text-indigo-700">
            Onexa<span style={{ color: "#22267A" }}>.</span>
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-1 static">
            <NavItem title="Home" />
            
            {/* Mega Menu for Programs */}
            <NavItem title="Programs" fullWidth>
              <div className="w-full bg-white border-b border-zinc-200 shadow-2xl shadow-black/5 p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4 pointer-events-none opacity-50"></div>
                <div className="max-w-7xl mx-auto relative z-10">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                      { title: "Academic Tutoring", icon: "ri-graduation-cap-line", desc: "Build a strong foundation." },
                      { title: "Competitive Exams", icon: "ri-trophy-line", desc: "Ace your next big test." },
                      { title: "Skill Development", icon: "ri-rocket-2-line", desc: "Learn real-world skills." },
                      { title: "Design Courses", icon: "ri-palette-line", desc: "Master creative tools." }
                    ].map((prog, idx) => (
                      <Link key={idx} href="#" className="group/card block rounded-2xl border border-zinc-100 bg-white overflow-hidden hover:border-zinc-300 hover:shadow-xl hover:shadow-black/[0.03] transition-all duration-300 hover:-translate-y-1">
                        {/* Image Placeholder */}
                        <div className="aspect-[4/3] bg-zinc-50 flex items-center justify-center border-b border-zinc-100 relative overflow-hidden">
                           <div className="absolute inset-0 bg-gradient-to-br from-zinc-100 to-zinc-50 opacity-50 group-hover/card:opacity-100 transition-opacity"></div>
                           <motion.i 
                             whileHover={{ scale: 1.1, rotate: 2 }}
                             className="ri-image-line text-4xl text-zinc-300 relative z-10 transition-colors group-hover/card:text-blue-500"
                           ></motion.i>
                        </div>
                        {/* Title */}
                        <div className="p-5 flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <i className={`${prog.icon} text-zinc-400 group-hover/card:text-blue-600 transition-colors`}></i>
                            <h3 className="text-sm font-semibold text-black">{prog.title}</h3>
                          </div>
                          <p className="text-xs text-zinc-500 ml-6">{prog.desc}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </NavItem>

            {/* Normal Dropdown for Courses */}
            <NavItem title="Courses">
              <div className="w-[550px] bg-white border border-zinc-200 rounded-3xl shadow-2xl shadow-black/5 p-5 flex gap-6 overflow-hidden relative">
                <div className="flex-1 relative z-10">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-4 px-3">Featured Courses</h3>
                  <ul className="space-y-1">
                    {[
                      { name: "Web Development Bootcamp", icon: "ri-code-line" }, 
                      { name: "Advanced UI/UX Design", icon: "ri-pen-nib-line" }, 
                      { name: "Data Science Fundamentals", icon: "ri-pie-chart-line" }, 
                      { name: "Digital Marketing Pro", icon: "ri-megaphone-line" }
                    ].map((course, i) => (
                      <li key={i}>
                        <Link href="#" className="flex items-center justify-between px-3 py-2.5 text-sm font-medium text-zinc-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all group/link">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-zinc-50 flex items-center justify-center text-zinc-400 group-hover/link:bg-white group-hover/link:text-blue-600 group-hover/link:shadow-sm transition-all">
                              <i className={course.icon}></i>
                            </div>
                            {course.name}
                          </div>
                          <i className="ri-arrow-right-line opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all"></i>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="px-3 mt-4 pt-4 border-t border-zinc-100">
                    <Link href="#" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors group/all">
                      View all courses <i className="ri-arrow-right-up-line group-hover/all:translate-x-0.5 group-hover/all:-translate-y-0.5 transition-transform"></i>
                    </Link>
                  </div>
                </div>
                <div className="w-5/12 rounded-2xl bg-zinc-100 overflow-hidden relative group/img cursor-pointer">
                  {/* Image Placeholder */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-100/80 to-indigo-50/80 flex items-center justify-center">
                    <i className="ri-play-circle-line text-5xl text-blue-600/50 group-hover/img:scale-110 group-hover/img:text-blue-600 transition-all duration-500"></i>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 via-black/40 to-transparent translate-y-2 group-hover/img:translate-y-0 transition-transform duration-300">
                    <span className="inline-block px-2 py-0.5 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wide rounded-md mb-2">New</span>
                    <p className="text-white text-sm font-semibold leading-tight">Master React & Next.js</p>
                  </div>
                </div>
              </div>
            </NavItem>

            <NavItem title="Mentors" />
            <NavItem title="Success Stories" />
            <NavItem title="About Us" />
            <NavItem title="Contact" />
          </div>

          <div className="flex items-center">
            <MagneticButton strength={0.1}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                  href="#" 
                  className="bg-black text-white px-6 py-2.5 rounded-full text-sm font-medium shadow-lg hover:shadow-xl hover:shadow-black/20 transition-all relative overflow-hidden group block"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Book Free Counseling
                    <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
                  </span>
                  <div className="absolute inset-0 bg-zinc-800 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
                </Link>
              </motion.div>
            </MagneticButton>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};
