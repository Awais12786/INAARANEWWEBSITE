import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

const marqueeItems = [
  "WORK EXPERIENCE",
  "WORK EXPERIENCE",
  "WORK EXPERIENCE",
  "WORK EXPERIENCE",
  "WORK EXPERIENCE",
  "WORK EXPERIENCE",
  "WORK EXPERIENCE",
  "WORK EXPERIENCE"
];

export default function FrameworkSection() {
  return (
    // Yahan pt-8 md:pt-12 kar diya gaya hai top padding kam karne k liye
    <section id="experience" className="pt-8 md:pt-12 pb-16 md:pb-32 bg-surface">
      
      <div className="py-4 mb-12 md:mb-20 overflow-hidden">
        <motion.div
          className="flex whitespace-nowrap font-oswald text-2xl md:text-4xl uppercase text-primary items-center w-max"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, ease: 'linear', duration: 150 }}
          style={{ willChange: "transform" }}
        >
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={index} className="flex items-center">
              <span className="px-8">{item}</span>
              <span className="text-xl md:text-3xl opacity-50">•</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8">
        <div className="flex flex-col gap-16 md:gap-24 lg:gap-32 relative">

          {/* Card 1 - Favikon */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img alt="Favikon" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://media.licdn.com/dms/image/v2/D4E22AQFS5e3-fc4ang/feedshare-shrink_2048_1536/B4EZz6hG8zIgAg-/0/1773729509614?e=1777507200&v=beta&t=18M0HOg6L0PZyc48x_6zRUWUuI0IrbvHnjJVJU1KAEM" />
                </div>
                <div className="absolute -right-4 md:-right-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">01</span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">Mar 2026 - Present</span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">Favikon</h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">Brand Partner</p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">United Kingdom</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2 - Leigh Day */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img alt="Leigh Day" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://media.licdn.com/dms/image/v2/D4E22AQGmnkkn9QdmvA/feedshare-shrink_800/B4EZzO5OnLJwAg-/0/1772997635803?e=1777507200&v=beta&t=yuBMQ5xEPQQxoejbcpUuHwUpo6J6iOJTvwCfOTmP9gU" />
                </div>
                <div className="absolute -left-4 md:-left-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">02</span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center text-left lg:text-right">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">Oct 2024 - Present</span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">Leigh Day</h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">Email Marketing & CRM Specialist</p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed mb-4">Manchester Area, UK</p>
                <p className="text-on-surface-variant text-sm md:text-base leading-relaxed opacity-80">
                  Managed end-to-end CRM campaigns (HubSpot & Dot Digital), increased open rates from 1,200 to 5,000+ during MOD campaigns. Built performance dashboards using GA4 and Excel.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 3 - K-Electric */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img alt="K-Electric" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://media.licdn.com/dms/image/v2/D4E22AQGoyZr_8yBdrw/feedshare-shrink_1280/B4EZxJZEkbLAAc-/0/1770757835423?e=1777507200&v=beta&t=Xk9GP65Rr_HP4tODFCCpK3z_efUWWw7eWXaQVGoWKS8" />
                </div>
                <div className="absolute -right-4 md:-right-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">03</span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">Jul 2022 - Sep 2023</span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">K-Electric</h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">Marketing Performance Analyst</p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed mt-4 opacity-80">
                  Led Excel-based forecasting, drove 5% uplift in annual revenue, improved smart-meter email campaign conversion rates by 25%.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 4 - foodpanda */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img alt="foodpanda" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://media.licdn.com/dms/image/v2/D4E22AQG9NZ6-NbjbHg/feedshare-shrink_800/B4EZuxlLsGJ8Ag-/0/1768210873729?e=1777507200&v=beta&t=WHjgc0x7Tl1b9D2TO9LQbJuvqotTRrpLSNlIq3afBuw" />
                </div>
                <div className="absolute -left-4 md:-left-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">04</span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center text-left lg:text-right">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">Feb 2022 - Jun 2022</span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">foodpanda</h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">Project Trainee (B2B Marketing)</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 5 - Careerhotline */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img alt="Careerhotline" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://media.licdn.com/dms/image/v2/D4E22AQGvRCoKfrZtbA/feedshare-shrink_800/B4EZtNw6y4HEAg-/0/1766536229074?e=1777507200&v=beta&t=6pTsbL180oBwRHPXpw8PO_6EJLot4hXP5orYNCk_164" />
                </div>
                <div className="absolute -right-4 md:-right-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">05</span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">Feb 2021 - May 2022</span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">Careerhotline</h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">Co-Founder</p>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}