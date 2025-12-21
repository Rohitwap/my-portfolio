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

  const mernStack = [
    { name: "MongoDB", url: "https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg" },
    { name: "Express", url: "https://cdn.worldvectorlogo.com/logos/express-109.svg" },
    { name: "React", url: "https://cdn.worldvectorlogo.com/logos/react-2.svg" },
    { name: "Node.js", url: "https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg" },
    { name: "JavaScript", url: "https://cdn.worldvectorlogo.com/logos/javascript-1.svg" },
    { name: "GitHub", url: "https://cdn.worldvectorlogo.com/logos/github-icon.svg" },
    { name: "Vercel", url: "https://cdn.worldvectorlogo.com/logos/vercel.svg" },
    { name: "Netlify", url: "https://cdn.worldvectorlogo.com/logos/netlify.svg" },
    { name: "Tailwind CSS", url: "https://cdn.worldvectorlogo.com/logos/tailwind-css-2.svg" },
    { name: "GSAP", url: "https://cdn.worldvectorlogo.com/logos/gsap-greensock.svg" }
  ];

  return (
    <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-y border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h3 className="text-center text-2xl md:text-3xl font-bold text-white mb-2">
          Trusted by MERN Stack Developer
        </h3>
        <p className="text-center text-gray-400 mb-8">
          Powering modern web experiences with industry-leading technologies
        </p>
        
        <div
          ref={marqueeRef}
          className="overflow-hidden relative"
        >
          <div className="marquee-content flex space-x-10">
            {[...mernStack, ...mernStack].map((tech, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-20 h-20 md:w-24 md:h-24 bg-white/5 rounded-xl p-4 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:scale-105 transition-all duration-300 cursor-pointer"
              >
                <img
                  src={tech.url}
                  alt={`${tech.name} logo`}
                  className="w-full h-full object-contain opacity-90 hover:opacity-100 transition-opacity duration-300"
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
