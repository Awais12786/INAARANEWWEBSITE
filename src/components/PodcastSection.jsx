import ScrollReveal from './ScrollReveal';

export default function PodcastSection() {
  return (
    <section id="certifications" className="py-16 md:py-32 bg-primary text-surface relative overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
        {/* Left Column */}
        <div>
          <ScrollReveal>
            <p className="font-script text-3xl md:text-4xl mb-4">Certifications</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-4xl md:text-6xl lg:text-[7rem] font-oswald tracking-tighter leading-[1.1] mb-10 uppercase">CONTINUOUS <br /> LEARNING</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="flex flex-col gap-4 max-w-md">
              <div className="bg-primary-container/20 px-6 py-3 md:px-8 md:py-4 rounded-xl flex items-center gap-4 font-bold border border-white/10">
                <span className="material-symbols-outlined text-secondary">analytics</span>
                <div>
                  <p className="text-[10px] md:text-xs opacity-60 uppercase">Certified</p>
                  <p className="text-sm md:text-base">HubSpot CRM & Marketing</p>
                </div>
              </div>
              <div className="bg-primary-container/20 px-6 py-3 md:px-8 md:py-4 rounded-xl flex items-center gap-4 font-bold border border-white/10">
                <span className="material-symbols-outlined text-secondary">database</span>
                <div>
                  <p className="text-[10px] md:text-xs opacity-60 uppercase">Certified</p>
                  <p className="text-sm md:text-base">Google Analytics (GA4)</p>
                </div>
              </div>
              <div className="bg-primary-container/20 px-6 py-3 md:px-8 md:py-4 rounded-xl flex items-center gap-4 font-bold border border-white/10">
                <span className="material-symbols-outlined text-secondary">mail</span>
                <div>
                  <p className="text-[10px] md:text-xs opacity-60 uppercase">Expertise</p>
                  <p className="text-sm md:text-base">Dot Digital Specialist</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Right Column */}
        <ScrollReveal direction="right" distance={50}>
          <div className="relative flex justify-center items-center w-full h-full py-10 lg:py-0">
            <svg className="absolute top-0 right-10 md:-top-10 md:-left-10 w-32 h-32 text-white/30 z-0 pointer-events-none" viewBox="0 0 100 100">
              <path d="M10,10 L30,30 M10,30 L30,10" stroke="currentColor" strokeWidth="2"></path>
              <path d="M70,10 L90,30 M70,30 L90,10" stroke="currentColor" strokeWidth="2"></path>
            </svg>

            <div className="relative w-full max-w-[300px] md:max-w-[340px] mx-auto z-10">
              <div className="rounded-[2.5rem] md:rounded-[3rem] border-[8px] md:border-[12px] border-primary shadow-2xl overflow-hidden bg-primary aspect-[9/16] relative">
                <img alt="Eli Stoilova - Education" className="w-full h-full object-cover" src="https://media.licdn.com/dms/image/v2/D4E22AQHTbQB_h_-d2w/feedshare-shrink_800/B4EZ0rxMEPG0Ac-/0/1774555808328?e=1777507200&v=beta&t=2bkuXie0ukaZyasEwU8x0LOp8HuZwjRjuTyLpRMy8CY" />
              </div>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
