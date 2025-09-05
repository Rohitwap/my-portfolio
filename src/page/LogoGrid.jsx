import React, { useState } from 'react';
import AnimatedLogo from './AnimatedLogo';

const LogoGrid = () => {
  const [animationCompleted, setAnimationCompleted] = useState(false);

  const logos = [
    {
      src: "https://logo.clearbit.com/reactjs.org?size=200",
      alt: "React",
      delay: 0.2
    },
    {
      src: "https://logo.clearbit.com/tailwindcss.com?size=200",
      alt: "Tailwind CSS",
      delay: 0.4
    },
    {
      src: "https://logo.clearbit.com/greensock.com?size=200",
      alt: "GSAP",
      delay: 0.6
    },
    {
      src: "https://logo.clearbit.com/nodejs.org?size=200",
      alt: "Node.js",
      delay: 0.8
    },
    {
      src: "https://logo.clearbit.com/mongodb.com?size=200",
      alt: "MongoDB",
      delay: 1.0
    },
    {
      src: "https://logo.clearbit.com/expressjs.com?size=200",
      alt: "Express.js",
      delay: 1.2
    },
    {
      src: "https://logo.clearbit.com/javascript.com?size=200",
      alt: "JavaScript",
      delay: 1.4
    },
    {
      src: "https://logo.clearbit.com/github.com?size=200",
      alt: "GitHub",
      delay: 1.6
    }
  ];

  const handleAllAnimationsComplete = () => {
    setAnimationCompleted(true);
  };

  const completedLogos = logos.filter((_, index) => index < logos.length - 1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">
            MARN Stack Showcase
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8">
            Powered by modern web technologies with smooth animations
          </p>
        </div>

        {/* Logo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-16">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:bg-white/10"
            >
              <AnimatedLogo
                src={logo.src}
                alt={logo.alt}
                delay={logo.delay}
                duration={0.8}
                className="w-24 h-24 md:w-32 md:h-32 mx-auto"
                onAnimationComplete={index === logos.length - 1 ? handleAllAnimationsComplete : undefined}
              />
              <p className="text-center text-gray-200 mt-4 font-semibold text-sm md:text-base">
                {logo.alt}
              </p>
            </div>
          ))}
        </div>

        {/* Animation Status */}
        {animationCompleted && (
          <div className="text-center">
            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-6 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-green-400 mb-2">
                🎉 All Animations Complete!
              </h3>
              <p className="text-gray-300">
                Smooth GSAP animations with Tailwind CSS styling
              </p>
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="text-center mt-12 space-y-4">
          <button
            onClick={() => window.location.reload()}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            ↻ Replay Animations
          </button>
          
          <div className="text-gray-400 text-sm">
            <p>Built with React, Tailwind CSS, and GSAP</p>
            <p>Optimized for MARN stack development</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoGrid;