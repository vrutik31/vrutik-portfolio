import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data/portfolio';
import { FaTimes, FaCheckCircle, FaProjectDiagram, FaExternalLinkAlt } from 'react-icons/fa';
import { SiAppstore, SiGoogleplay } from 'react-icons/si';

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-darker/90 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 20, opacity: 0 }}
        className="glass-card max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8 md:p-12 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-white text-2xl transition-colors"
        >
          <FaTimes />
        </button>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left: Basic Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded-full uppercase tracking-widest">
                {project.category}
              </span>
              <span className="text-slate-500 text-xs">{project.platform}</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-6">{project.title}</h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              {project.description}
            </p>

            <div className="space-y-6">
              <div>
                <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                  <FaProjectDiagram className="text-primary" /> Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span key={t} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Features & Responsibilities */}
          <div className="space-y-8">
            <div>
              <h4 className="text-xl font-bold text-white mb-4">Key Features</h4>
              <ul className="space-y-3">
                {project.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-300">
                    <FaCheckCircle className="text-primary mt-1 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold text-white mb-4">My Contributions</h4>
              <ul className="space-y-3">
                {project.responsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0"></div>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row gap-4">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center justify-center gap-2 px-8 py-4"
            >
              <FaExternalLinkAlt /> Visit Live Website
            </a>
          )}
          {project.playstore && project.playstore !== '#' && !project.link && (
            <a
              href={project.playstore}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center justify-center gap-2 px-8 py-4"
            >
              <SiGoogleplay /> Live Preview (Android)
            </a>
          )}
          {project.appstore && project.appstore !== '#' && !project.link && (
            <a
              href={project.appstore}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600"
            >
              <SiAppstore /> Live Preview (iOS)
            </a>
          )}
          {!project.playstore && !project.appstore && !project.link && (
            <button className="btn-primary flex items-center justify-center gap-2 px-8 py-4 opacity-50 cursor-not-allowed">
              <FaExternalLinkAlt /> Live Preview Unavailable
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const categories = ['All', ...new Set(projects.map(p => p.category))];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Featured <span className="gradient-text">Projects</span>
          </motion.h2>
          <p className="text-slate-400">A detailed look into my technical projects and contributions.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full border transition-all duration-300 ${filter === cat
                  ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20'
                  : 'border-white/10 text-slate-400 hover:border-primary/50'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="glass-card overflow-hidden group rounded-3xl cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                {/* Mockup Image Placeholder */}
                <div className="h-56 bg-[#747A96] flex flex-col items-center justify-center p-6 relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                  {project.image ? (
                    <img src={project.image} alt={project.title} className="w-full h-full object-contain p-8 relative z-0 group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <h3 className="text-3xl font-bold text-white group-hover:text-primary transition-all group-hover:scale-110 uppercase tracking-widest text-center">{project.title}</h3>
                  )}
                  {!project.image && <span className="mt-4 text-xs text-white font-mono tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">CLICK TO VIEW DETAILS</span>}
                </div>

                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">{project.title}</h3>
                    <span className="text-[10px] uppercase tracking-widest bg-primary/20 text-primary px-3 py-1 rounded-full font-bold">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm mb-6 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.slice(0, 3).map(t => (
                      <span key={t} className="text-[10px] text-slate-400 bg-white/5 border border-white/10 px-2 py-1 rounded">
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 3 && <span className="text-[10px] text-primary">+{project.tech.length - 3} more</span>}
                  </div>

                  <button className="w-full py-3 bg-white/5 group-hover:bg-primary transition-all rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2">
                    View Details
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
