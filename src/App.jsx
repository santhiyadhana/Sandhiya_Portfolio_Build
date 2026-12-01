import { useState } from 'react';
import Background3D from './components/Background3D';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Recognition from './components/Recognition';
import CallToAction from './components/CallToAction';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="min-h-screen relative font-sans bg-[#F4EFEA] text-[#1A1918] selection:bg-[#C85A32] selection:text-white">
      <Background3D />
      <Navbar openResume={() => setIsResumeOpen(true)} />
      <main className="relative z-10">
        <Hero openResume={() => setIsResumeOpen(true)} />
        <About />
        <Services />
        <Skills />
        <Projects />
        <Experience />
        <Recognition />
        <CallToAction />
        <Contact />
      </main>
      <Footer openResume={() => setIsResumeOpen(true)} />
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
