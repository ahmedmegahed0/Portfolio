export default function About() {
  return (
    <>
      <section className="py-stack-xl px-gutter max-w-container-max mx-auto relative" id="about">
        <div className="absolute right-0 top-1/4 w-96 h-96 bg-secondary-container/10 rounded-full blur-[100px] pointer-events-none z-[-1]"></div>
        <div className="animate-on-scroll">
          <h3 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg font-bold mb-12 flex items-center gap-4">
            <span className="text-primary font-mono text-sm uppercase tracking-widest opacity-60">01.</span>
            About Me
            <div className="h-px bg-white/10 flex-grow ml-4"></div>
          </h3>
          <div className="glass-panel rounded-2xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-transparent"></div>
            <p className="font-body-base text-subheading text-on-surface-variant leading-relaxed mb-8">
              I am a passionate Front-End Developer dedicated to crafting engaging digital experiences. I specialize in modern JavaScript frameworks and functional design patterns, translating complex requirements into elegant, performant interfaces.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-label-sm text-label-sm text-primary uppercase tracking-widest mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">code_blocks</span> Current Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-mono">React</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-mono">Next.js</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-mono">TypeScript</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-mono">Tailwind CSS</span>
                </div>
              </div>
              <div>
                <h4 className="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">school</span> Currently Learning
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-full text-xs font-mono">Data Analysis</span>
                  <span className="px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-full text-xs font-mono">Python</span>
                  <span className="px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-full text-xs font-mono">Machine Learning</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="h-stack-sm md:h-stack-md w-full"></div>
    </>
  );
}
