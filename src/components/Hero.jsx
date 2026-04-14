import ScrollReveal from './ScrollReveal';

export default function Hero() {
  return (
    <section id="hero" className="relative pt-20 md:pt-32 pb-16 lg:pb-24 overflow-hidden bg-surface flex items-center min-h-[85vh]">
      {/* Background text — outside grid so it spans full viewport */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none overflow-hidden w-full max-w-screen-2xl mx-auto px-4 md:px-8 @container">
        <h1 className="absolute -bottom-4 left-4 md:left-8 origin-bottom-left -rotate-[15deg] font-oswald text-[clamp(2.5rem,11cqw,15rem)] text-primary whitespace-nowrap leading-none uppercase">INAARA TOURYANI</h1>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10 w-full">

        <div className="lg:col-span-5 z-10 relative order-2 lg:order-1">
          <ScrollReveal delay={0.1}>
            <div className="relative inline-block mb-4">
              <p className="font-script text-xl md:text-3xl text-secondary-container rotate-[-5deg] mb-4">Email Marketing & CRM Specialist 📧</p>
              <svg className="absolute -top-6 -left-10 w-24 h-24 text-accent-pink opacity-50" viewBox="0 0 100 100">
                <circle cx="50" cy="50" fill="none" r="40" stroke="currentColor" strokeDasharray="5 5" strokeWidth="2"></circle>
              </svg>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.25}>
            <h2 className="text-5xl md:text-7xl font-oswald text-primary leading-tight uppercase mb-8">Mastering <br /> <span className="text-secondary">CRM & Data</span></h2>
          </ScrollReveal>
          <ScrollReveal delay={0.4}>
            <a href="#contact" className="inline-block bg-secondary text-white px-8 md:px-10 py-3 md:py-4 rounded-full text-base md:text-lg font-bold hover:scale-105 transition-transform editorial-shadow">
              Work With Me
            </a>
          </ScrollReveal>
        </div>

        <div className="lg:col-span-7 z-10 flex justify-center lg:justify-end order-1 lg:order-2">
          <ScrollReveal direction="right" distance={50} delay={0.2}>
            <div className="relative inline-block mt-4 lg:mt-0 w-full max-w-[500px]">
              <img alt="Inaara Touryani - Email Marketing & CRM Specialist" className="w-full h-auto object-cover rounded-xl grayscale-0 opacity-[0.85] hover:opacity-100 transition-opacity duration-500 aspect-[5/6]" src="https://lh3.googleusercontent.com/sitesv/AA5AbUB-CZeu6IulowsxBzR4pLktmQ3OgUZBU7Uk8hBT74k74pEC6gt37uqMquXsrM6DJXgbbcaMhZKx8PHWTFK-BGFQXuefbQZ8h7cJgkhBhII8p9UBRoxppAbNz6yJ0jClvsfxTLIujVaw2DN9_lx6ghtgky_pN8bTqhHzXKFhei8W4foX4Ii9Ip68Im4vKlFaGV9Z3332z8gnLIQxvqVSyNImRXR77Y2WyxjDLMM=w1280" />

              <div className="absolute -bottom-4 -right-4 md:-bottom-8 md:-right-8 w-32 h-32 md:w-48 md:h-48 bg-secondary-container rounded-full flex items-center justify-center border-4 md:border-8 border-surface shadow-xl group">
                <div className="text-white font-oswald text-sm md:text-2xl text-center leading-tight -rotate-12 z-10 uppercase">
                  CRM <br /> SPECIALIST
                </div>

                <svg viewBox="0 0 150 150" className="absolute inset-0 w-full h-full pointer-events-none animate-spin-slow">
                  <defs>
                    <path id="circlePathText" d="M 75, 14 A 61, 61 0 1, 1 74.9, 14" />
                  </defs>
                  <text fontSize="11" fill="white" fontFamily="Oswald, sans-serif" letterSpacing="3" opacity="0.9">
                    <textPath href="#circlePathText" startOffset="0%">
                      HUBSPOT · DOT DIGITAL · EMAIL MARKETING · ANALYTICS ·
                    </textPath>
                  </text>
                </svg>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
