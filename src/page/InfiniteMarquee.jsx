import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const InfiniteMarquee = () => {
  const marqueeRef = useRef(null);

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    const content = marquee.querySelector('.marquee-content');
    const contentWidth = content.scrollWidth / 2;
    const duration = 20;

    const tl = gsap.timeline({ repeat: -1 });

    tl.to(content, {
      x: -contentWidth,
      duration: duration,
      ease: "none",
      modifiers: {
        x: gsap.utils.unitize(x => parseFloat(x) % contentWidth)
      }
    });

    // Pause on hover
    const handleHover = () => tl.pause();
    const handleHoverEnd = () => tl.play();

    marquee.addEventListener('mouseenter', handleHover);
    marquee.addEventListener('mouseleave', handleHoverEnd);

    return () => {
      tl.kill();
      marquee.removeEventListener('mouseenter', handleHover);
      marquee.removeEventListener('mouseleave', handleHoverEnd);
    };
  }, []);

  const techLogos = [
    "react",
    "tailwindcss",
    "greensock",
    "nodejs",
    "mongodb",
    "expressjs",
    "javascript",
    "github",
    "vercel",
    "netlify"
  ];

  const logoUrls = techLogos.map(tech => 
    `https://logo.clearbit.com/${tech}.com?size=100`
  );

  return (
    <div className="bg-gray-800/50 border-y border-white/10 py-8">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-center text-xl font-semibold text-gray-300 mb-6">
          Trusted by Leading Technologies
        </h3>
        
        <div
          ref={marqueeRef}
          className="overflow-hidden relative"
        >
          <div className="marquee-content flex space-x-8">
            {[...logoUrls, ...logoUrls].map((logo, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 bg-white/5 rounded-lg p-3 backdrop-blur-sm border border-white/10"
              >
                <img
                  src={logo}
                  alt={`Tech logo ${index + 1}`}
                  className="w-full h-full object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfiniteMarquee;
