import React from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaChevronDown } from 'react-icons/fa';
import { personalDetails } from '../data/portfolio';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Blobs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/20 rounded-full blur-[150px] animate-float"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-primary font-medium tracking-[0.2em] uppercase mb-4">Welcome to my universe</h2>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Hi, I'm <span className="gradient-text">{personalDetails.name}</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            A <span className="text-white">{personalDetails.role}</span> specialized in building high-performance 
            web applications and responsive user interfaces.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              View My Work
            </motion.a>
            {/* 
              To enable CV download: 
              1. Place your resume.pdf in the 'public' folder 
              2. Change href to '/resume.pdf' 
            */}
            {/* 
            <motion.a
              href="/Vrutik_Hirpara_Resume.pdf"
              download="Vrutik_Hirpara_Resume.pdf"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 border border-white/20 rounded-full font-semibold hover:bg-white/5 transition-all flex items-center gap-2 cursor-pointer"
            >
              <FaDownload className="text-sm" /> Download CV
            </motion.a> 
            */}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <a href="#about" className="text-slate-500 hover:text-white transition-colors animate-bounce">
            <FaChevronDown size={24} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
