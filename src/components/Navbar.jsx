import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'HOME', href: '#home', id: 'home' },
  { name: 'ABOUT', href: '#about', id: 'about' },
  { name: 'SERVICES', href: '#services', id: 'services' },
  { name: 'WORK', href: '#work', id: 'work' },
  { name: 'EXPERIENCE', href: '#experience', id: 'experience' },
  { name: 'CONTACT', href: '#contact', id: 'contact' },
];

export default function Navbar({ openResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sectionIds = ['home', 'about', 'services', 'work', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/95 backdrop-blur-md py-4 border-b border-ink/10 shadow-sm'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full border-2 border-terracotta flex items-center justify-center relative overflow-hidden bg-cream group-hover:scale-105 transition-transform">
            <div className="absolute inset-0 border border-terracotta/40 rounded-full rotate-45 scale-125" />
            <span className="font-black text-xs text-ink">SR</span>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-sm tracking-wider uppercase text-ink group-hover:text-terracotta transition-colors">
              SANTHIYA RAVICHANDAR
            </span>
            <span className="text-[10px] font-bold tracking-widest text-ink-subtle uppercase">
              FULL-STACK DEVELOPER
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className="relative text-xs font-extrabold tracking-widest text-ink hover:text-terracotta transition-colors flex flex-col items-center py-1"
              >
                <span>{link.name}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-terracotta absolute -bottom-1" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden sm:flex items-center gap-3">
          <a
            href="#contact"
            className="px-6 py-2.5 rounded-full bg-terracotta hover:bg-terracotta-hover text-white text-xs font-extrabold tracking-wider uppercase transition-all duration-300 shadow-md hover:scale-105 active:scale-95 flex items-center gap-1.5"
          >
            <span>LET&apos;S COLLABORATE</span>
          </a>
          <button
            onClick={openResume}
            aria-label="Toggle Menu & Resume"
            className="w-10 h-10 rounded-full bg-ink text-white flex items-center justify-center hover:bg-terracotta transition-colors"
          >
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>

        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-ink"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="sm:hidden bg-cream border-b border-ink/10 px-6 py-6 space-y-4 shadow-xl">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-black tracking-widest text-ink py-2 border-b border-ink/5 hover:text-terracotta"
              >
                {link.name}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full block text-center py-3 rounded-full bg-terracotta text-white text-xs font-extrabold tracking-wider uppercase shadow-md"
          >
            LET&apos;S COLLABORATE
          </a>
        </div>
      )}
    </header>
  );
}
