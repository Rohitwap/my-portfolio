import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './About.css';
import AnimatedLogo from './AnimatedLogo';
import InfiniteMarquee from './InfiniteMarquee';

// Importing image assets (replace with your actual image paths)
import image1 from '../assets/a1.jpg';
import image2 from '../assets/a2.jpg';
import image3 from '../assets/a3.jpg';
import image4 from '../assets/a4.jpg';
import image5 from '../assets/a5.jpg';
import image6 from '../assets/a1.jpg';

const About = () => {
  const componentRef = useRef(null);
  const imagesRef = useRef([]);
  const emblaRef = useRef(null);
  const slideRefs = useRef([]);

  // Sample image data with responsive column spans and heights
  const images = [
    { src: image1, alt: 'MongoDB Database', span: 'md:col-span-1 col-span-2', height: 'md:h-64 h-48' },
    { src: image2, alt: 'Express.js Framework', span: 'md:col-span-2 col-span-2', height: 'md:h-48 h-40' },
    { src: image3, alt: 'React Library', span: 'md:col-span-1 col-span-2', height: 'md:h-64 h-48' },
    { src: image4, alt: 'Node.js Runtime', span: 'md:col-span-1 col-span-2', height: 'md:h-48 h-40' },
    { src: image5, alt: 'Full Stack Development', span: 'md:col-span-2 col-span-2', height: 'md:h-64 h-48' },
    { src: image6, alt: 'Web Technologies', span: 'md:col-span-1 col-span-2', height: 'md:h-48 h-40' },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        gsap.from('.about', {
          duration: 1,
          opacity: 0,
          y: 50,
          ease: 'power3.out',
        });

        gsap.from('.grid-item', {
          duration: 0.8,
          opacity: 0,
          y: 30,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          delay: 0.3,
        });

        gsap.from('.description', {
          duration: 1,
          opacity: 0,
          x: -30,
          delay: 0.8,
          ease: 'power2.out',
        });
      });

      mm.add("(max-width: 767px)", () => {
        gsap.from('.about', {
          duration: 0.8,
          opacity: 0,
          y: 30,
          ease: 'power3.out',
        });

        gsap.from('.grid-item', {
          duration: 0.6,
          opacity: 0,
          y: 20,
          stagger: 0.08,
          ease: 'back.out(1.5)',
          delay: 0.2,
        });

        gsap.from('.description', {
          duration: 0.8,
          opacity: 0,
          y: 20,
          delay: 0.6,
          ease: 'power2.out',
        });
      });
    }, componentRef);

    return () => ctx.revert();
  }, []);

  const handleMouseEnter = (index) => {
    gsap.to(imagesRef.current[index], {
      duration: 0.3,
      scale: 1.05,
      ease: 'power1.out',
    });
  };

  const handleMouseLeave = (index) => {
    gsap.to(imagesRef.current[index], {
      duration: 0.3,
      scale: 1,
      ease: 'power1.out',
    });
  };

  return (
    <div ref={componentRef} className="about-container px-4 md:px-8 lg:px-12">
      <section className="about">
        <h2 className="about-title text-3xl md:text-4xl lg:text-5xl mb-8 md:mb-12">About Our Tech Stack</h2>

        <div className="grid-container grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className={`grid-item ${image.span} ${image.height} overflow-hidden rounded-xl cursor-pointer`}
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={() => handleMouseLeave(index)}
            >
              <img
                ref={el => imagesRef.current[index] = el}
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300"
              />
            </div>
          ))}
        </div>

        <div className="description mt-8 md:mt-12">
          <p className="text-lg md:text-2xl lg:text-3xl">
            Our application is built with the powerful <span className="text-green-600 font-semibold">MERN stack</span>,
            combining <span className="text-green-500 font-medium">MongoDB</span> for flexible document-based data storage,
            <span className="text-gray-700 font-medium"> Express.js</span> for robust server-side application handling,
            <span className="text-blue-500 font-medium"> React</span> for creating dynamic and responsive user interfaces,
            and <span className="text-green-700 font-medium">Node.js</span> for efficient JavaScript runtime execution.
          </p>
          <p className="text-base md:text-xl lg:text-2xl mt-4 text-gray-100">
            This combination allows us to build scalable, high-performance web applications with a seamless development experience.
          </p>
        </div>
      </section>
      <div className='digital mt-8 md:mt-12'>
        <AnimatedLogo />
        <InfiniteMarquee/>
      </div>
    </div>
  );
};

export default About;