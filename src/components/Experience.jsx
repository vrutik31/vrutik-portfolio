import React from 'react';
import { motion } from 'framer-motion';
import { experience, education } from '../data/portfolio';
import { FaBriefcase, FaGraduationCap, FaCalendarAlt } from 'react-icons/fa';

const Experience = () => {
  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-1/2 -z-10"></div>

      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Professional <span className="gradient-text">Journey</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">A timeline of my professional growth and educational background.</p>
        </motion.div>

        <div className="space-y-12">
          {experience.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col md:flex-row gap-8 items-start relative group"
            >
              {/* Left Side: Time & Icon */}
              <div className="md:w-1/4 flex flex-col md:items-end gap-2 shrink-0 pt-2">
                <div className="flex items-center gap-2 text-primary font-bold tracking-wider uppercase text-sm">
                  <FaCalendarAlt className="text-xs" />
                  {exp.duration}
                </div>
                <div className="hidden md:flex w-12 h-12 rounded-full glass border-primary/20 items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <FaBriefcase />
                </div>
              </div>

              {/* Connector Line (visible only on desktop) */}
              <div className="hidden md:block absolute left-1/4 top-14 bottom-[-3rem] w-[2px] bg-gradient-to-b from-primary/50 to-transparent ml-[23px] -z-10"></div>

              {/* Right Side: Content Card */}
              <div className="md:w-3/4 w-full">
                <div className="glass-card p-8 rounded-3xl relative overflow-hidden hover:translate-x-2 transition-transform duration-300">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:bg-primary/10 transition-colors"></div>
                  
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-primary transition-colors">{exp.role}</h3>
                    <h4 className="text-secondary font-semibold text-lg mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-secondary"></span>
                      {exp.link ? (
                        <a href={exp.link} target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-primary transition-colors">
                          {exp.company}
                        </a>
                      ) : (
                        exp.company
                      )}
                    </h4>
                    <p className="text-slate-400 leading-relaxed text-base md:text-lg">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Education = () => {
  return (
    <section id="education" className="section-padding bg-white/[0.01]">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Academic <span className="gradient-text">Background</span></h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, i) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card p-10 rounded-3xl flex items-start gap-8 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-primary shrink-0 text-3xl group-hover:scale-110 transition-transform shadow-lg shadow-primary/5">
                {edu.icon}
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-white leading-tight">{edu.institution}</h3>
                <p className="text-secondary font-semibold text-lg">{edu.degree}</p>
                <div className="flex items-center gap-2 text-slate-500 font-medium">
                  <FaCalendarAlt className="text-xs" />
                  {edu.year}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
