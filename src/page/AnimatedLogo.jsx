import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';

const AnimatedLogo = ({ 
  src, 
  alt, 
  delay = 0, 
  duration = 1, 
  className = "",
  onAnimationComplete 
}) => {
  const logoRef = useRef(null);
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight });

  // Handle window resize with debounce for better performance
  useEffect(() => {
    let timeoutId;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setDimensions({
          width: window.innerWidth,
          height: window.innerHeight
        });
      }, 150);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    const logo = logoRef.current;
    const container = containerRef.current;
    
    if (logo && container) {
      const timeline = gsap.timeline({
        delay: delay,
        onComplete: onAnimationComplete
      });

      // Responsive animation values based on screen size
      const getResponsiveValues = () => {
        if (dimensions.width < 480) { // Mobile
          return { xOffset: 30, rotationAngle: 2, scale: 0.9 };
        } else if (dimensions.width < 768) { // Tablet
          return { xOffset: 50, rotationAngle: 3, scale: 0.95 };
        } else if (dimensions.width < 1024) { // Small Desktop
          return { xOffset: 75, rotationAngle: 4, scale: 1 };
        } else { // Large Desktop
          return { xOffset: 100, rotationAngle: 5, scale: 1 };
        }
      };

      const { xOffset, rotationAngle, scale } = getResponsiveValues();

      timeline
        .fromTo(container,
          {
            x: xOffset,
            opacity: 0,
            rotation: rotationAngle,
            scale: scale
          },
          {
            x: 0,
            opacity: 1,
            rotation: 0,
            scale: 1,
            duration: duration * 0.7,
            ease: "back.out(1.7)"
          }
        )
        .to(logo, {
          opacity: 1,
          duration: duration * 0.3,
          ease: "power2.out"
        }, "-=0.2");

      return () => {
        timeline.kill();
      };
    }
  }, [src, delay, duration, onAnimationComplete, dimensions]);

  return (
    <div
      ref={containerRef}
      className={`relative group cursor-pointer transform-gpu ${className}`}
      style={{
        maxWidth: '100%',
        margin: '0 auto',
        padding: '1rem'
      }}
    >
      <img
        ref={logoRef}
        src={src}
        alt={alt}
        className="w-full h-auto object-contain opacity-0 transition-all duration-300 group-hover:scale-110 group-hover:brightness-110
                   max-w-[200px] sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl 2xl:max-w-2xl"
        loading="lazy"
        onError={(e) => {
          e.target.src = "https://via.placeholder.com/200x200/374151/9CA3AF?text=Logo+Not+Found";
        }}
        style={{
          maxHeight: `min(${dimensions.height * 0.8}px, 80vh)`,
          width: 'auto'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
    </div>
  );
};

export default AnimatedLogo;