import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export default function Footer({ openResume }) {
  return (
    <footer className="relative bg-obsidian-deep text-silver py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border-2 border-terracotta flex items-center justify-center bg-obsidian-deep">
                <span className="font-black text-xs text-white">SR</span>
              </div>
              <div>
                <h3 className="font-extrabold text-white text-sm uppercase">
                  {personalInfo.name}
                </h3>
                <p className="text-[10px] font-bold text-terracotta uppercase tracking-wider">
                  {personalInfo.title}
                </p>
              </div>
            </div>
            <p className="text-xs text-ink-subtle leading-relaxed">
              Engineering full-stack systems, Java microservices, and dynamic web applications.
            </p>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-black text-white uppercase tracking-widest">
              NAVIGATION
            </div>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <a href="#home" className="hover:text-terracotta transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-terracotta transition-colors">
                  About Me
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-terracotta transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-terracotta transition-colors">
                  Featured Work
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-terracotta transition-colors">
                  Experience
                </a>
              </li>
              <li>
                <button
                  onClick={openResume}
                  className="hover:text-terracotta transition-colors"
                >
                  Resume View
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-black text-white uppercase tracking-widest">
              SPECIALIZATIONS
            </div>
            <ul className="space-y-2 text-xs font-semibold text-ink-subtle">
              <li>Java Spring Boot</li>
              <li>Python &amp; Django</li>
              <li>React.js Full-Stack</li>
              <li>Power BI &amp; Business Systems</li>
            </ul>
          </div>

          <div className="space-y-4">
            <div className="text-xs font-black text-white uppercase tracking-widest">
              CONNECT
            </div>
            <div className="text-xs text-silver space-y-1">
              <div>{personalInfo.email}</div>
              <div>{personalInfo.phone}</div>
              <div>{personalInfo.location}</div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-terracotta transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-terracotta transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="w-9 h-9 rounded-full bg-terracotta flex items-center justify-center text-white hover:scale-110 transition-transform ml-auto"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-ink-subtle gap-4">
          <p>&copy; {new Date().getFullYear()} Santhiya Ravichandar. All rights reserved.</p>
          <p className="font-mono text-[11px]">Coimbatore, Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
}
