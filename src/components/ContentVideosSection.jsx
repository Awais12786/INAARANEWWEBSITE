import { motion } from 'framer-motion';

const videos = [
  "https://www.youtube.com/embed/rJFwdaO5zKc?si=4dhAiySaIFniYa5q",
  "https://www.youtube.com/embed/V9gnzbawLpg?si=5m5iHYdeIWYAYkC4",
  "https://www.youtube.com/embed/ssDCR5-wf1c?si=a46pUbH99tAZBabX",
  "https://www.youtube.com/embed/wTGbyKTbvMI?si=XaW2lQuSkOgQ5n_D",
  "https://www.youtube.com/embed/bFE82d_lQOQ?si=vwfLbVgeQ3Nj_jK8"
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export default function ContentVideosSection() {
  return (
    <section className="py-16 md:py-28 bg-primary relative overflow-hidden">
      {/* Subtle decorative background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent-pink/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary-container/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-14 md:mb-20"
        >
          <p className="font-script text-3xl md:text-4xl mb-4 text-accent-pink">
            Featured
          </p>
          <h2 className="text-5xl md:text-7xl lg:text-[7rem] font-oswald text-surface tracking-tighter leading-[1.05] uppercase mb-6">
            INSIGHTS
          </h2>
          <p className="text-surface/70 text-base md:text-lg max-w-lg leading-relaxed">
            Interviews and journeys in CRM and Email Marketing{' '}
            <span className="text-accent-pink">•</span> 2025
          </p>
        </motion.div>

        {/* 3 Videos per row grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {videos.map((url, index) => {
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group flex flex-col"
              >
                {/* Ab tamam videos ka size bilkul barabar (equal) hoga */}
                <div className="relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl bg-black/10 transition-all duration-500 group-hover:-translate-y-2 aspect-video w-full border border-surface/5 group-hover:border-accent-pink/30">
                  <iframe
                    src={url}
                    title={`YouTube video player ${index + 1}`}
                    className="absolute top-0 left-0 w-full h-full rounded-3xl"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  ></iframe>
                </div>

                {/* Video index badge */}
                <div className="mt-5 flex items-center gap-4 px-2">
                  <span className="w-10 h-10 rounded-full bg-secondary-container/20 group-hover:bg-secondary-container transition-colors duration-300 flex items-center justify-center text-sm font-oswald text-surface group-hover:text-primary font-bold">
                    0{index + 1}
                  </span>
                  <div className="h-[2px] flex-1 bg-surface/10 group-hover:bg-accent-pink/40 transition-colors duration-300" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Prominent Channel Link Button */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-20 md:mt-28 text-center"
        >
          <a 
            href="https://www.youtube.com/channel/UCeFDVdm5njglOODcdGNOxsQ" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block bg-secondary text-white px-10 md:px-14 py-4 md:py-5 rounded-full text-lg md:text-xl font-oswald uppercase tracking-widest hover:scale-105 hover:bg-opacity-90 transition-all shadow-xl hover:shadow-secondary/30"
          >
            Watch More on YouTube
          </a>
        </motion.div>
      </div>
    </section>
  );
}