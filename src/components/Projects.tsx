"use client";

import { useState } from "react";

interface Project {
  title: string;
  type: string;
  description: string;
  tech: string[];
  image?: string;
  video?: string;
  github?: string;
  live?: string;
}

const allProjects: Project[] = [
  {
    title: "Sadat City University Website",
    type: "Featured Project",
    description: "A comprehensive redesign of the university's main portal. Improved navigation architecture, implemented responsive design across all endpoints, and integrated dynamic content management for faculty and students.",
    tech: ["React", "Tailwind CSS", "Framer Motion", "REST API"],
    image: "/projects/ai_sadat.png",
    video: "/projects/graduation.mp4",
    live: "https://sadat-university-2.vercel.app/",
    github: "https://github.com/ahmedmegahed0",
  },
  {
    title: "Gold Shop Management System",
    type: "Internal Tool",
    description: "A bespoke dashboard for inventory and sales management for a retail jewelry business. Features real-time price calculation based on global gold rates, secure user authentication, and detailed sales analytics reporting.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    image: "/projects/ai_gold_shop.png",
    live: "https://gold-system0.vercel.app/login",
    github: "https://github.com/ahmedmegahed0",
  },
  {
    title: "Toys Import/Export Warehouse System",
    type: "05/2026 – 06/2026",
    description: "Designed and developed the front-end of a live, in-production management system for a toys import/export warehouse using React, with the back-end built collaboratively with a colleague using NestJS. The system handles inventory, shipments, and stock tracking for day-to-day warehouse operations.",
    tech: ["React", "NestJS"],
    image: "/projects/ai_toys.png",
    live: "https://store-system-six.vercel.app/login",
    github: "https://github.com/ahmedmegahed0",
  },
  {
    title: "Real Estate Tracking System",
    type: "10/2025 – 01/2026",
    description: "Designed and developed a responsive web application using React, Tailwind CSS for tracking real estate projects and units, with emphasis on performance, reusable components, and modern UI/UX principles.",
    tech: ["React", "Tailwind CSS"],
    image: "/projects/ai_real_estate.png",
    live: "https://realestate-ekzf.vercel.app/",
    github: "https://github.com/ahmedmegahed0",
  },
  {
    title: "Educational Platform",
    type: "Web Application",
    description: "Built a demo educational platform using React, featuring course listings, lesson pages, and a clean, responsive UI, focused on practicing component structure, routing, and state management in a real-world-style application.",
    tech: ["React", "Tailwind CSS"],
    image: "/projects/ai_education.png",
    live: "https://educational-puce.vercel.app/",
    github: "https://github.com/ahmedmegahed0",
  },
  {
    title: "E-Commerce Website",
    type: "Web Application",
    description: "Developed a modern e-commerce frontend using React. Implemented product pages, cart functionality, state management, and responsive design.",
    tech: ["HTML", "CSS", "JavaScript", "React"],
    image: "/projects/ai_ecommerce.png",
    live: "https://ecommerce-flame-three-35.vercel.app/",
    github: "https://github.com/ahmedmegahed0",
  },
  {
    title: "Apple-Style 3D Product Website",
    type: "Interactive Website",
    description: "Built an Apple-inspired product website using React, Three.js, GSAP, and TailwindCSS, featuring interactive 3D product scenes, smooth scroll animations, pinned sections, and a responsive design, with a focus on learning modern frontend workflows and animation-driven UI.",
    tech: ["React", "Three.js", "GSAP", "Tailwind CSS"],
    image: "/projects/ai_apple3d.png",
    live: "https://macbookmg.vercel.app/",
    github: "https://github.com/ahmedmegahed0",
  },
  {
    title: "Prayer Times Web App",
    type: "Web Application",
    description: "A responsive web application that displays daily prayer times for any selected city in Egypt using a real-time Prayer Times API. Built with clean UI, fast performance, and fully optimized for mobile and desktop views.",
    tech: ["React", "API"],
    image: "/projects/ai_prayer_times.png",
    live: "https://prayera.vercel.app/",
    github: "https://github.com/ahmedmegahed0",
  },
  {
    title: "Weather Website Application",
    type: "Web Application",
    description: "Built a dynamic weather web app that fetches real-time data using an API. Implemented search functionality, responsive UI, and clean component structure.",
    tech: ["HTML", "CSS", "JavaScript", "API"],
    image: "/projects/ai_weather.png",
    live: "https://ahmedmegahed0.github.io/weather-app/",
    github: "https://github.com/ahmedmegahed0",
  },
  {
    title: "CRUD Application",
    type: "Web Application",
    description: "Built a full CRUD (Create, Read, Update, Delete) web application. Implemented form validation, dynamic DOM updates, local storage handling, and responsive UI components.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/projects/ai_crud.png",
    github: "https://github.com/ahmedmegahed0",
  }
];

export default function Projects() {
  const [showAllProjects, setShowAllProjects] = useState(false);

  return (
    <>
      <section className="py-stack-md px-gutter max-w-container-max mx-auto" id="projects">
        <div className="animate-on-scroll">
          <h3 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg font-bold mb-12 flex items-center gap-4">
            <span className="text-primary font-mono text-sm uppercase tracking-widest opacity-60">03.</span>
            Selected Work
            <div className="h-px bg-white/10 flex-grow ml-4"></div>
          </h3>
          <div className="space-y-16 md:space-y-32">
            {allProjects.slice(0, showAllProjects ? allProjects.length : 5).map((project, index) => {
              const isEven = index % 2 === 0;
              const bgClass = isEven ? 'bg-primary/20' : 'bg-secondary/20';
              const textClass = isEven ? 'text-primary' : 'text-secondary';
              const hoverTextClass = isEven ? 'hover:text-primary' : 'hover:text-secondary';

              return (
                <div key={index} className="flex flex-col md:flex-row items-center gap-8 md:gap-16 group">
                  {isEven ? (
                    <>
                      <div className="w-full md:w-7/12 relative rounded-2xl overflow-hidden glass-panel aspect-video md:aspect-[4/3] order-1 md:order-1">
                        <div className={`absolute inset-0 ${bgClass} opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay z-10`}></div>
                        {project.video ? (
                          <video
                            src={project.video}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        ) : project.image ? (
                          <div
                            className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat group-hover:scale-105 transition-transform duration-700"
                            style={{ backgroundImage: `url('${project.image}')` }}
                          ></div>
                        ) : (
                          <div className="absolute inset-0 w-full h-full bg-surface-container flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                            <span className="material-symbols-outlined text-6xl text-on-surface-variant opacity-50">terminal</span>
                          </div>
                        )}
                      </div>
                      <div className="w-full md:w-5/12 order-2 md:order-2 md:text-right text-left">
                        <p className={`font-mono ${textClass} text-sm mb-2`}>{project.type}</p>
                        <h4 className="font-headline-lg text-subheading md:text-3xl font-bold mb-6">{project.title}</h4>
                        <div className="glass-panel p-6 rounded-xl mb-6 md:-ml-12 relative z-20 text-left md:text-right text-on-surface-variant font-body-base text-sm leading-relaxed shadow-2xl">
                          {project.description}
                        </div>
                        <ul className="flex flex-wrap md:justify-end gap-3 font-mono text-xs text-on-surface-variant mb-8">
                          {project.tech.map((t, i) => (
                            <li key={i}>{t}</li>
                          ))}
                        </ul>
                        <div className="flex md:justify-end gap-4">
                          {project.github && (
                            <a aria-label="GitHub Repository" className={`text-on-surface ${hoverTextClass} transition-colors p-2`} href={project.github} target="_blank" rel="noopener noreferrer">
                              <span className="material-symbols-outlined">code</span>
                            </a>
                          )}
                          {project.live && (
                            <a aria-label="Live Demo" className={`text-on-surface ${hoverTextClass} transition-colors p-2`} href={project.live} target="_blank" rel="noopener noreferrer">
                              <span className="material-symbols-outlined">open_in_new</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-full md:w-5/12 order-2 md:order-1 text-left">
                        <p className={`font-mono ${textClass} text-sm mb-2`}>{project.type}</p>
                        <h4 className="font-headline-lg text-subheading md:text-3xl font-bold mb-6">{project.title}</h4>
                        <div className="glass-panel p-6 rounded-xl mb-6 md:-mr-12 relative z-20 text-on-surface-variant font-body-base text-sm leading-relaxed shadow-2xl">
                          {project.description}
                        </div>
                        <ul className="flex flex-wrap gap-3 font-mono text-xs text-on-surface-variant mb-8">
                          {project.tech.map((t, i) => (
                            <li key={i}>{t}</li>
                          ))}
                        </ul>
                        <div className="flex gap-4">
                          {project.github && (
                            <a aria-label="GitHub Repository" className={`text-on-surface ${hoverTextClass} transition-colors p-2`} href={project.github} target="_blank" rel="noopener noreferrer">
                              <span className="material-symbols-outlined">code</span>
                            </a>
                          )}
                          {project.live && (
                            <a aria-label="Live Demo" className={`text-on-surface ${hoverTextClass} transition-colors p-2`} href={project.live} target="_blank" rel="noopener noreferrer">
                              <span className="material-symbols-outlined">open_in_new</span>
                            </a>
                          )}
                        </div>
                      </div>
                      <div className="w-full md:w-7/12 order-1 md:order-2 relative rounded-2xl overflow-hidden glass-panel aspect-video md:aspect-[4/3]">
                        <div className={`absolute inset-0 ${bgClass} opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay z-10`}></div>
                        {project.video ? (
                          <video
                            src={project.video}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        ) : project.image ? (
                          <div
                            className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat group-hover:scale-105 transition-transform duration-700"
                            style={{ backgroundImage: `url('${project.image}')` }}
                          ></div>
                        ) : (
                          <div className="absolute inset-0 w-full h-full bg-surface-container flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                            <span className="material-symbols-outlined text-6xl text-on-surface-variant opacity-50">terminal</span>
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {allProjects.length > 5 && (
            <div className="mt-16 text-center">
              <button
                onClick={() => setShowAllProjects(!showAllProjects)}
                className="inline-flex items-center gap-2 bg-transparent border border-white/20 text-on-surface px-8 py-4 rounded-full font-label-sm text-sm uppercase tracking-widest hover:bg-white/10 transition-all duration-300"
              >
                {showAllProjects ? 'Show Less' : 'View All Projects'}
                <span className="material-symbols-outlined text-lg">
                  {showAllProjects ? 'expand_less' : 'expand_more'}
                </span>
              </button>
            </div>
          )}
        </div>
      </section>

      <div className="h-stack-md w-full"></div>
    </>
  );
}
