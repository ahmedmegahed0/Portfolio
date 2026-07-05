export default function Skills() {
  return (
    <>
      <section className="py-stack-md px-gutter max-w-container-max mx-auto relative" id="skills">
        <div className="absolute left-0 top-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none z-[-1]"></div>
        <div className="animate-on-scroll">
          <h3 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg font-bold mb-12 flex items-center gap-4">
            <span className="text-primary font-mono text-sm uppercase tracking-widest opacity-60">02.</span>
            Expertise
            <div className="h-px bg-white/10 flex-grow ml-4"></div>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-panel p-6 rounded-xl group hover:-translate-y-2 transition-transform duration-300">
              <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <span className="material-symbols-outlined text-on-surface group-hover:text-primary">devices</span>
              </div>
              <h4 className="font-subheading text-subheading font-semibold mb-4">Frontend</h4>
              <ul className="space-y-3 font-body-base text-sm text-on-surface-variant">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> HTML5 / CSS3</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> JavaScript (ES6+)</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> React.js</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Tailwind CSS</li>
              </ul>
            </div>
            <div className="glass-panel p-6 rounded-xl group hover:-translate-y-2 transition-transform duration-300">
              <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center mb-6 group-hover:bg-secondary/20 transition-colors">
                <span className="material-symbols-outlined text-on-surface group-hover:text-secondary">database</span>
              </div>
              <h4 className="font-subheading text-subheading font-semibold mb-4">Backend Basics</h4>
              <ul className="space-y-3 font-body-base text-sm text-on-surface-variant">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Node.js</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Express</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> RESTful APIs</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> MongoDB (Familiar)</li>
              </ul>
            </div>
            <div className="glass-panel p-6 rounded-xl group hover:-translate-y-2 transition-transform duration-300">
              <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center mb-6 group-hover:bg-tertiary/20 transition-colors">
                <span className="material-symbols-outlined text-on-surface group-hover:text-tertiary">build</span>
              </div>
              <h4 className="font-subheading text-subheading font-semibold mb-4">Tools</h4>
              <ul className="space-y-3 font-body-base text-sm text-on-surface-variant">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> Git / GitHub</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> VS Code</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> Figma</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> Vercel</li>
              </ul>
            </div>
            <div className="glass-panel p-6 rounded-xl group hover:-translate-y-2 transition-transform duration-300">
              <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center mb-6 group-hover:bg-primary-fixed/20 transition-colors">
                <span className="material-symbols-outlined text-on-surface group-hover:text-primary-fixed">analytics</span>
              </div>
              <h4 className="font-subheading text-subheading font-semibold mb-4">Data Analysis</h4>
              <ul className="space-y-3 font-body-base text-sm text-on-surface-variant">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary-fixed"></span> Python</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary-fixed"></span> Pandas / NumPy</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary-fixed"></span> Data Visualization</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary-fixed"></span> SQL</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="h-stack-md w-full"></div>
    </>
  );
}
