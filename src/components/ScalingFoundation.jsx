import { useState, useRef, useEffect } from 'react';
import ScrollReveal from './ScrollReveal';

export default function ScalingFoundation() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-16 md:py-24 bg-[#f8d7da]">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <ScrollReveal direction="left" distance={40}>
          <div className="relative">
            <img alt="Eli Stoilova - Bio" className="w-full aspect-[4/5] object-cover rounded-lg editorial-shadow" src="https://media.licdn.com/dms/image/v2/D4E22AQH_5ZPpBatwjA/feedshare-shrink_800/B4EZ1k5EuEJ8Ag-/0/1775514176823?e=1777507200&v=beta&t=iUu1iZvx5sDVEJ_8OKOnv1pGtO9OqelRlTyI6nywdPs" />
          </div>
        </ScrollReveal>
        <div>
          <ScrollReveal delay={0.15}>
            {/* Ab animated circle siraf "Targets" word pe apply kiya gaya hai */}
            <h3 className="text-3xl md:text-5xl font-oswald text-primary leading-tight mb-8 relative z-10">
              Translating lifecycle KPIs into Actionable 
              <span ref={sectionRef} className="relative inline-block z-0 ml-2 mr-2">
                Targets
                <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] md:w-[115%] h-[140%] md:h-[150%] text-secondary pointer-events-none -z-10" viewBox="0 0 100 50" preserveAspectRatio="none">
                  <ellipse
                    cx="50"
                    cy="25"
                    rx="48"
                    ry="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    pathLength="100"
                    className="opacity-90"
                    style={{
                      strokeDasharray: 100,
                      strokeDashoffset: isVisible ? 0 : 100,
                      transition: 'stroke-dashoffset 1.5s ease-in-out',
                    }}
                  />
                </svg>
              </span>
              .
            </h3>
            {/* Paragraphs ki length short hi rakhi hai */}
            <p className="text-on-surface-variant text-lg md:text-xl leading-relaxed mb-6">
              Hi, I'm Inaara. 👋 An Email Marketing & CRM Specialist with 3+ years of cross-sector experience. Recognized as a Top 1% LinkedIn creator globally.
            </p>
            <p className="text-on-surface-variant text-lg md:text-xl leading-relaxed">
              I specialize in email copywriting, automation, and data-driven optimization—building campaigns that don't just perform, but truly connect.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <div className="flex flex-col gap-6 mt-8 md:mt-12">
              <div className="flex items-start gap-4 text-primary font-bold text-sm md:text-base uppercase tracking-widest font-oswald">
                <span className="material-symbols-outlined text-secondary shrink-0">school</span>
                <div>
                  <p>MSc Advanced Marketing (Distinction), University of Liverpool</p>
                  <p className="text-xs opacity-60 mt-1 italic">Sep 2023 – Sep 2024</p>
                </div>
              </div>
              <div className="flex items-start gap-4 text-primary font-bold text-sm md:text-base uppercase tracking-widest font-oswald">
                <span className="material-symbols-outlined text-secondary shrink-0">school</span>
                <div>
                  <p>Bachelor of Business Administration (BBA), Marketing, IBA</p>
                  <p className="text-xs opacity-60 mt-1 italic">2018 – 2022</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-4">
                <a href="#projects" className="bg-secondary text-white px-8 md:px-10 py-3 md:py-4 rounded-full text-base md:text-lg font-bold hover:scale-105 transition-transform flex items-center gap-2">
                  View Portfolio
                  <span className="material-symbols-outlined">arrow_outward</span>
                </a>
                <div className="flex flex-row items-center gap-2 text-secondary-container font-script text-xl md:text-2xl">
                  <span>United Kingdom</span>
                  <span className="material-symbols-outlined">location_on</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}