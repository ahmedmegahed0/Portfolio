import { useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <div className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-6xl z-50 animate-fade-in-up">
        <nav
          className="bg-surface/70 backdrop-blur-2xl border border-white/10 rounded-full px-6 py-3 md:py-4 shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex justify-between items-center transition-all duration-300"
          id="navbar"
        >
          <a
            className="hover:scale-105 active:scale-95 transition-transform px-2"
            href="#home"
          >
            <Image 
              src="/projects/logo.png" 
              alt="Logo" 
              width={48} 
              height={48} 
              className="object-contain"
              priority
            />
          </a>
          
          <ul className="hidden lg:flex items-center gap-8 font-label-sm text-sm uppercase tracking-wider">
            <li>
              <a className="text-primary font-bold border-b-2 border-primary pb-1 active:scale-95 transition-transform" href="#home">Home</a>
            </li>
            <li>
              <a className="text-on-surface-variant hover:text-on-surface transition-colors hover:bg-white/5 duration-300 px-3 py-2 rounded-full active:scale-95" href="#about">About</a>
            </li>
            <li>
              <a className="text-on-surface-variant hover:text-on-surface transition-colors hover:bg-white/5 duration-300 px-3 py-2 rounded-full active:scale-95" href="#skills">Skills</a>
            </li>
            <li>
              <a className="text-on-surface-variant hover:text-on-surface transition-colors hover:bg-white/5 duration-300 px-3 py-2 rounded-full active:scale-95" href="#projects">Projects</a>
            </li>
            <li>
              <a className="text-on-surface-variant hover:text-on-surface transition-colors hover:bg-white/5 duration-300 px-3 py-2 rounded-full active:scale-95" href="#experience">Experience</a>
            </li>
            <li>
              <a className="text-on-surface-variant hover:text-on-surface transition-colors hover:bg-white/5 duration-300 px-3 py-2 rounded-full active:scale-95" href="#contact">Contact</a>
            </li>
          </ul>

          <div className="hidden lg:flex items-center gap-4 border-l border-white/10 pl-6 ml-2">
            <a href="https://www.linkedin.com/in/ahmed-megahed-5bb120272/" target="_blank" rel="noopener noreferrer" className="text-on-surface-variant hover:text-primary transition-all hover:scale-110 active:scale-95 duration-300 hover:drop-shadow-[0_0_10px_rgba(173,198,255,0.5)]" aria-label="LinkedIn">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="https://github.com/ahmedmegahed0" target="_blank" rel="noopener noreferrer" className="text-on-surface-variant hover:text-primary transition-all hover:scale-110 active:scale-95 duration-300 hover:drop-shadow-[0_0_10px_rgba(173,198,255,0.5)]" aria-label="GitHub">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a href="mailto:ahmedmegahed580@gmail.com" className="text-on-surface-variant hover:text-primary transition-all hover:scale-110 active:scale-95 duration-300 hover:drop-shadow-[0_0_10px_rgba(173,198,255,0.5)]" aria-label="Gmail">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
              </svg>
            </a>
            <a href="https://www.facebook.com/ahmed.megahed.50746/" target="_blank" rel="noopener noreferrer" className="text-on-surface-variant hover:text-primary transition-all hover:scale-110 active:scale-95 duration-300 hover:drop-shadow-[0_0_10px_rgba(173,198,255,0.5)]" aria-label="Facebook">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
          </div>

          <button className="lg:hidden text-on-surface p-2 hover:bg-white/5 rounded-full transition-colors" onClick={() => setIsMobileMenuOpen(true)}>
            <span className="material-symbols-outlined text-2xl">menu</span>
          </button>
        </nav>
      </div>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-surface/95 backdrop-blur-3xl z-40 flex flex-col justify-center items-center gap-8 pt-16 animate-fade-in-up"
        >
          <button 
            className="absolute top-6 right-gutter text-on-surface p-2 hover:bg-white/10 rounded-full transition-colors" 
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
          <a className="font-headline-lg-mobile text-headline-lg-mobile text-primary mobile-link" href="#home" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
          <a className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface-variant mobile-link" href="#about" onClick={() => setIsMobileMenuOpen(false)}>About</a>
          <a className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface-variant mobile-link" href="#skills" onClick={() => setIsMobileMenuOpen(false)}>Skills</a>
          <a className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface-variant mobile-link" href="#projects" onClick={() => setIsMobileMenuOpen(false)}>Projects</a>
          <a className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface-variant mobile-link" href="#experience" onClick={() => setIsMobileMenuOpen(false)}>Experience</a>
          <a className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface-variant mobile-link" href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
          
          <div className="flex items-center gap-6 mt-8">
            <a href="https://www.linkedin.com/in/ahmed-megahed-5bb120272/" target="_blank" rel="noopener noreferrer" className="text-on-surface-variant hover:text-primary transition-colors">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="https://github.com/ahmedmegahed0" target="_blank" rel="noopener noreferrer" className="text-on-surface-variant hover:text-primary transition-colors">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a href="mailto:ahmedmegahed580@gmail.com" className="text-on-surface-variant hover:text-primary transition-colors">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
              </svg>
            </a>
            <a href="https://www.facebook.com/ahmed.megahed.50746/" target="_blank" rel="noopener noreferrer" className="text-on-surface-variant hover:text-primary transition-colors">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
