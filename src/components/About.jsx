import React from 'react';
import { FaCode } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { personalDetails, skills } from '../data/portfolio';

const About = () => {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold mb-6">About <span className="gradient-text">Me</span></h2>
          <p className="text-lg text-slate-400 mb-8 leading-relaxed">
            {personalDetails.summary}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="text-slate-500 text-sm uppercase tracking-wider mb-1">Email</p>
              <a href={`mailto:${personalDetails.email}`} className="text-white font-medium break-all hover:text-primary transition-colors">{personalDetails.email}</a>
            </div>
            <div>
              <p className="text-slate-500 text-sm uppercase tracking-wider mb-1">Location</p>
              <p className="text-white font-medium">{personalDetails.location}</p>
            </div>
            <div>
              <p className="text-slate-500 text-sm uppercase tracking-wider mb-1">Experience</p>
              <p className="text-white font-medium">1+ Years</p>
            </div>
            <div>
              <p className="text-slate-500 text-sm uppercase tracking-wider mb-1">Role</p>
              <p className="text-white font-medium">{personalDetails.role}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="aspect-auto md:aspect-square glass-card rounded-3xl overflow-hidden flex flex-col items-center justify-center p-6 sm:p-12 text-center relative py-12">
             {/* Background Decoration */}
             <div className="absolute -top-10 -right-10 text-[12rem] text-primary/5 font-mono select-none pointer-events-none group-hover:text-primary/10 transition-colors duration-500">
               {"</>"}
             </div>
             
             <div className="relative z-10">
               <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center text-white text-3xl mb-8 mx-auto shadow-lg shadow-primary/20 animate-float">
                 <FaCode />
               </div>
               <p className="text-xl md:text-2xl font-medium text-white italic leading-relaxed mb-6">
                 "Building apps is not just about code, it's about solving real-world problems through technology."
               </p>
               <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
             </div>
          </div>
          
          {/* Accent Blobs */}
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/10 blur-3xl rounded-full -z-10 animate-pulse"></div>
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary/10 blur-3xl rounded-full -z-10 animate-float"></div>
        </motion.div>
      </div>
    </section>
  );
};

export const Skills = () => {
  return (
    <section id="skills" className="section-padding bg-white/[0.02]">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-4"
        >
          My <span className="gradient-text">Skills</span>
        </motion.h2>
        <p className="text-slate-400">The tools and technologies I use to bring ideas to life.</p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {skills.map((skill, i) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -5 }}
            className="glass-card p-6 flex flex-col items-center gap-4 group"
          >
            <div className="text-4xl group-hover:scale-110 transition-transform duration-300">
              {skill.icon}
            </div>
            <span className="font-medium text-sm text-center">{skill.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default About;
