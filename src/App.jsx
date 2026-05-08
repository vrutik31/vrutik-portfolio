import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About, { Skills } from './components/About';
import Experience, { Education } from './components/Experience';
import Projects from './components/Projects';
import Contact, { Footer } from './components/Contact';

function App() {
  return (
    <div className="bg-darker text-slate-300 min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
