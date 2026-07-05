export default function ExperienceEducation() {
  return (
    <>
      <section className="py-stack-md px-gutter max-w-container-max mx-auto relative" id="experience">
        <div className="absolute right-0 bottom-0 w-80 h-80 bg-primary-container/5 rounded-full blur-[100px] pointer-events-none z-[-1]"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="animate-on-scroll">
            <h3 className="font-headline-lg text-subheading md:text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">work</span>
              Experience
            </h3>
            <div className="relative border-l border-white/10 pl-8 ml-4 space-y-12">
              <div className="relative">
                <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-[#0B0B0B] border-2 border-primary"></div>
                <h4 className="font-subheading text-lg font-semibold text-on-surface">Data Analysis Intern</h4>
                <p className="font-label-sm text-label-sm text-primary mb-3">DEPI (Digital Egypt Pioneers Initiative) | 2023 - Present</p>
                <p className="font-body-base text-sm text-on-surface-variant leading-relaxed">
                  Participating in an intensive training program focused on data analytics, visualization, and Python scripting. Applying theoretical concepts to real-world datasets to derive actionable insights.
                </p>
              </div>
            </div>
          </div>
          <div className="animate-on-scroll" id="education">
            <h3 className="font-headline-lg text-subheading md:text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary">school</span>
              Education
            </h3>
            <div className="relative border-l border-white/10 pl-8 ml-4 space-y-12">
              <div className="relative">
                <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-[#0B0B0B] border-2 border-secondary"></div>
                <h4 className="font-subheading text-lg font-semibold text-on-surface">Bachelor of Computer Science</h4>
                <p className="font-label-sm text-label-sm text-secondary mb-3">Sadat City University (SCU) | Expected 2025</p>
                <p className="font-body-base text-sm text-on-surface-variant leading-relaxed">
                  Core coursework includes Data Structures, Algorithms, Web Engineering, and Database Systems. Active member of the university tech club.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="h-stack-xl w-full"></div>
    </>
  );
}
