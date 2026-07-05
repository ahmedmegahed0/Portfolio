import Image from "next/image";
import meImage from "../app/me2.png";

export default function Hero() {
  return (
    <section
      className="min-h-[85vh] flex flex-col-reverse md:flex-row justify-center md:justify-between items-center px-gutter max-w-container-max mx-auto text-center md:text-left relative pt-20 md:pt-10 gap-12"
      id="home"
    >
      {/* Text Left Side */}
      <div className="w-full md:w-1/2 flex flex-col items-center md:items-start animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <div className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wider">Available for Work</span>
        </div>

        <h1 className="font-display-xl text-headline-lg-mobile md:text-[40px] leading-tight font-bold mb-6 tracking-tighter text-gradient">
          Ahmed Mohamed Ibrahem Megahed
        </h1>

        <h2 className="font-headline-lg text-subheading md:text-2xl text-on-surface-variant mb-6 flex items-center justify-center md:justify-start gap-3">
          <span className="material-symbols-outlined text-primary text-3xl">terminal</span>
          Front-End Web Developer
        </h2>

        <p className="font-body-base text-body-base text-on-surface-variant max-w-xl mx-auto md:mx-0 mb-10 md:text-lg leading-relaxed">
          Building modern, scalable and production-ready web applications with a focus on seamless user experiences and pixel-perfect design.
        </p>

        <div className="flex flex-wrap justify-center md:justify-start gap-4">
          <div className="magnetic-wrap">
            <a
              className="inline-flex items-center gap-2 bg-primary text-on-primary px-8 py-4 rounded-full font-label-sm text-sm uppercase tracking-widest hover:bg-white transition-all duration-300 hover:shadow-[0_0_30px_rgba(173,198,255,0.4)] group relative overflow-hidden font-bold"
              href="#projects"
            >
              <span className="relative z-10">View Projects</span>
              <span className="material-symbols-outlined relative z-10 group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </a>
          </div>
          <div className="magnetic-wrap">
            <a
              className="inline-flex items-center gap-2 bg-transparent border border-white/20 text-on-surface px-8 py-4 rounded-full font-label-sm text-sm uppercase tracking-widest hover:bg-white/10 transition-all duration-300"
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Ahmed_Megahed_CV.pdf"
            >
              <span className="material-symbols-outlined text-lg">download</span>
              Download CV
            </a>
          </div>
        </div>
      </div>

      {/* Avatar Right Side */}
      <div className="w-full md:w-1/2 flex justify-center md:justify-end animate-fade-in-up mt-8 md:mt-0">
        <div className="relative w-80 h-80 md:w-[500px] md:h-[600px] group animate-float">
          <div className="absolute inset-0 bg-primary/20 rounded-[40px] rotate-3 group-hover:rotate-6 transition-all duration-500 blur-xl"></div>
          <Image
            src={meImage}
            alt="Ahmed Mohamed Megahed"
            className="w-full h-full object-contain relative z-10 transition-all duration-500 scale-105 group-hover:scale-110 drop-shadow-[0_0_40px_rgba(173,198,255,0.4)]"
            priority
          />
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <a className="text-on-surface-variant hover:text-primary transition-colors flex flex-col items-center gap-2" href="#about">
          <span className="font-mono text-xs tracking-widest">SCROLL</span>
          <span className="material-symbols-outlined text-2xl">expand_more</span>
        </a>
      </div>
    </section>
  );
}
