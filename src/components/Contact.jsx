import React from 'react';
import { motion } from 'framer-motion';
import { personalDetails } from '../data/portfolio';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLinkedin, FaGithub } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4"
          >
            Get In <span className="gradient-text">Touch</span>
          </motion.h2>
          <p className="text-slate-400">Feel free to reach out for collaborations or just a friendly hello!</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.a
              href={`mailto:${personalDetails.email}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-card p-8 rounded-3xl text-center group hover:border-primary/50 transition-all block"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary text-2xl mx-auto mb-6 group-hover:scale-110 transition-transform">
                <FaEnvelope />
              </div>
              <h4 className="font-bold text-lg mb-2">Email</h4>
              <p className="text-slate-400 text-sm break-all">{personalDetails.email}</p>
            </motion.a>

            <motion.a
              href={`tel:${personalDetails.phone.replaceAll(' ', '')}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-card p-8 rounded-3xl text-center group hover:border-secondary/50 transition-all block"
            >
              <div className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center text-secondary text-2xl mx-auto mb-6 group-hover:scale-110 transition-transform">
                <FaPhoneAlt />
              </div>
              <h4 className="font-bold text-lg mb-2">Call</h4>
              <p className="text-slate-400 text-sm">{personalDetails.phone}</p>
            </motion.a>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="glass-card p-8 rounded-3xl text-center group hover:border-primary/50 transition-all"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary text-2xl mx-auto mb-6 group-hover:scale-110 transition-transform">
                <FaMapMarkerAlt />
              </div>
              <h4 className="font-bold text-lg mb-2">Location</h4>
              <p className="text-slate-400 text-sm">{personalDetails.location}</p>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-16 text-center"
          >
            <p className="text-slate-500 mb-8">Follow me on social media</p>
            <div className="flex justify-center gap-6">
              <a 
                href={personalDetails.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary transition-all text-2xl"
              >
                <FaLinkedin />
              </a>
              <a 
                href={personalDetails.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary transition-all text-2xl"
              >
                <FaGithub />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
        <div>
          <h2 className="text-2xl font-bold gradient-text mb-2">Vrutik.</h2>
          <p className="text-slate-500 text-sm">© 2026 Vrutik Hirpara</p>
         
        </div>

        <div className="flex gap-8 text-sm text-slate-500 font-medium">
          <a href="#home" className="hover:text-white transition-colors">Home</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
