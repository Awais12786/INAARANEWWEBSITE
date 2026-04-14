import ScrollReveal from './ScrollReveal';

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-32 bg-surface">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
        <ScrollReveal direction="left" distance={40}>
          <div className="relative">
            <img alt="Eli Stoilova - Projects" className="w-full h-auto object-cover rounded-2xl shadow-xl" src="https://media.licdn.com/dms/image/v2/D4E22AQELORIjM5jPow/feedshare-shrink_800/B4EZx58kFHHwAk-/0/1771572446165?e=1777507200&v=beta&t=w3YqWrJ5_dojOyTZUgbah5zbiDQ8P0IKFBjG4ObQGEo" />
          </div>
        </ScrollReveal>
        <div>
          <ScrollReveal>
            <h2 className="text-5xl md:text-8xl font-oswald text-primary mb-12 md:mb-16 tracking-tighter uppercase text-center lg:text-left">PROJECTS</h2>
          </ScrollReveal>
          <div className="space-y-0">
            <ScrollReveal delay={0.1}>
              <a href="https://sites.google.com/view/inaara-touryani-get-to-know-me/home" target="_blank" rel="noopener noreferrer" className="block w-full group py-6 md:py-12 border-t border-primary/10 flex justify-between items-center cursor-pointer">
                <div className="pr-4 md:pr-8">
                  <h4 className="text-2xl md:text-3xl font-oswald text-primary group-hover:text-secondary transition-colors uppercase leading-tight">Personal Portfolio</h4>
                  <p className="text-on-surface-variant mt-2 text-sm md:text-base">Comprehensive look at my journey, from CRM strategies to data-driven marketing success stories.</p>
                </div>
                <span className="material-symbols-outlined text-secondary text-3xl md:text-4xl rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 shrink-0">arrow_forward</span>
              </a>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <a href="https://www.linkedin.com/in/inaara-touryani/" target="_blank" rel="noopener noreferrer" className="block w-full group py-6 md:py-12 border-t border-primary/10 flex justify-between items-center cursor-pointer">
                <div className="pr-4 md:pr-8">
                  <h4 className="text-2xl md:text-3xl font-oswald text-primary group-hover:text-secondary transition-colors uppercase leading-tight">Keeping yourself relevant in your career</h4>
                  <p className="text-on-surface-variant mt-2 text-sm md:text-base">Insights on staying ahead in the evolving landscape of digital marketing and CRM technology.</p>
                </div>
                <span className="material-symbols-outlined text-secondary text-3xl md:text-4xl rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 shrink-0">arrow_forward</span>
              </a>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <a href="https://www.linkedin.com/in/inaara-touryani/" target="_blank" rel="noopener noreferrer" className="block w-full group py-6 md:py-12 border-t border-b border-primary/10 flex justify-between items-center cursor-pointer">
                <div className="pr-4 md:pr-8">
                  <h4 className="text-2xl md:text-3xl font-oswald text-primary group-hover:text-secondary transition-colors uppercase leading-tight">Email has the power to build a community</h4>
                  <p className="text-on-surface-variant mt-2 text-sm md:text-base">Exploring how strategic email campaigns foster connection and long-term brand loyalty.</p>
                </div>
                <span className="material-symbols-outlined text-secondary text-3xl md:text-4xl rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 shrink-0">arrow_forward</span>
              </a>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
