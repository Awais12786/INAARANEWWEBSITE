import React from 'react';

const logos = [
  { name: "Coursera", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Coursera_logo_%282020%29.svg/3840px-Coursera_logo_%282020%29.svg.png" },
  { name: "Mailchimp", url: "https://logos-world.net/wp-content/uploads/2021/02/Mailchimp-Logo-2018-present.png" },
  { name: "Warmy", url: "../public/warmy.png" },
  { name: "Favikon", url: "https://s3-eu-west-1.amazonaws.com/tpd/logos/66c72c69a384aee5c4b20e43/0x0.png" },
  { name: "Hibiscus Monkey", url: "https://image.pitchbook.com/Qtcl1alEjworkSMhqaiiUGC3ewA1769536419459_200x200" }
];

export default function LogoTicker() {
  return (
    <section className="py-12 md:py-20 bg-[#FDF9F1] overflow-hidden relative w-full">
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .mobile-marquee {
            display: flex;
            width: max-content;
            animation: marquee 25s linear infinite;
          }
          @media (min-width: 768px) {
            .mobile-marquee {
              animation: none !important;
              transform: none !important;
              display: none !important; 
            }
          }
          .smoke-edges {
            -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
            mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
          }
        `}
      </style>

      <div className="max-w-screen-3l mx-auto px-4 md:px-8 mb-12">
        <h2 className="text-center font-oswald text-secondary-container text-xl md:text-3xl tracking-[0.2em] uppercase font-bold">Brand Partnerships</h2>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-0">
        <div className="flex overflow-hidden relative w-full smoke-edges py-2 md:justify-center">

          {/* === MOBILE VIEW === */}
          <div className="flex items-center md:hidden mobile-marquee">
            {/* FIRST SET */}
            <div className="flex gap-x-12 items-center px-6 flex-shrink-0">
              {logos.map((logo, index) => (
                <img
                  key={'mobile-original-' + index}
                  src={logo.url}
                  alt={logo.name}
                  title={logo.name}
                  className="w-24 h-8 object-contain transition-all duration-300 flex-shrink-0 hover:scale-105"
                />
              ))}
            </div>

            {/* DUPLICATE SET */}
            <div className="flex gap-x-12 items-center px-6 flex-shrink-0">
              {logos.map((logo, index) => (
                <img
                  key={'mobile-dup-' + index}
                  src={logo.url}
                  alt={logo.name}
                  title={logo.name}
                  className="w-24 h-8 object-contain transition-all duration-300 flex-shrink-0 hover:scale-105"
                />
              ))}
            </div>
          </div>

          {/* === DESKTOP VIEW === */}
          <div className="hidden md:flex flex-nowrap items-center md:justify-center md:gap-x-16 px-8 w-max">
            {logos.map((logo, index) => (
              <img
                key={'desktop-' + index}
                src={logo.url}
                alt={logo.name}
                title={logo.name}
                className="w-48 h-20 object-contain transition-all duration-300 hover:scale-105"
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}