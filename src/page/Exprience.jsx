import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const ExperiencePage = () => {
  const scrollIndicatorRef = useRef(null);
  const statCardsRef = useRef([]);
  const experienceCardsRef = useRef([]);
  const testimonialCardsRef = useRef([]);
  const cardHoversRef = useRef([]);

  // Initialize ref arrays
  useEffect(() => {
    statCardsRef.current = statCardsRef.current.slice(0, 4);
    experienceCardsRef.current = experienceCardsRef.current.slice(0, 4);
    testimonialCardsRef.current = testimonialCardsRef.current.slice(0, 3);
  }, []);

  useEffect(() => {
    // Animate the stats cards
    gsap.to('.stat-card', {
      scrollTrigger: {
        trigger: '.stat-card',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      opacity: 1,
      y: 0,
      stagger: 0.2,
      duration: 1,
      ease: 'power3.out'
    });
    
    // Animate experience cards
    gsap.to('.experience-card', {
      scrollTrigger: {
        trigger: '.experience-card',
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out'
    });
    
    // Animate testimonial cards
    gsap.to('.testimonial-card', {
      scrollTrigger: {
        trigger: '.testimonial-card',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power2.out'
    });
    
    // Scroll indicator animation
    const handleScroll = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      if (scrollIndicatorRef.current) {
        scrollIndicatorRef.current.style.width = `${scrolled}%`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    // Add hover animation to cards
    const cards = document.querySelectorAll('.card-hover');
    cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card, {
          y: -5,
          duration: 0.3,
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
        });
      });
      
      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          y: 0,
          duration: 0.3,
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
        });
      });
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="bg-gray-50">
      {/* Scroll indicator */}
      <div ref={scrollIndicatorRef} className="scroll-indicator"></div>

      {/* Navigation */}
      <nav className="fixed w-full bg-white bg-opacity-90 backdrop-blur-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <span className="text-indigo-600 font-bold text-2xl">Studio<span className="font-light">Canvas</span></span>
              </div>
              <div className="hidden md:ml-10 md:flex md:space-x-8">
                <a href="#" className="text-gray-600 hover:text-indigo-600 px-3 py-2 text-sm font-medium">Work</a>
                <a href="#" className="text-gray-600 hover:text-indigo-600 px-3 py-2 text-sm font-medium">Services</a>
                <a href="#" className="text-indigo-600 font-medium px-3 py-2 text-sm">Experience</a>
                <a href="#" className="text-gray-600 hover:text-indigo-600 px-3 py-2 text-sm font-medium">About</a>
                <a href="#" className="text-gray-600 hover:text-indigo-600 px-3 py-2 text-sm font-medium">Contact</a>
              </div>
            </div>
            <div className="flex items-center">
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                Start a Project
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Crafting <span className="gradient-text">Digital Experiences</span> That Matter</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">We blend strategy, design, and technology to create meaningful digital products that users love.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <div className="bg-white p-8 rounded-2xl shadow-sm card-hover">
              <div className="feature-icon bg-blue-100 text-blue-600">
                <i className="fas fa-pencil-ruler"></i>
              </div>
              <h3 className="text-xl font-semibold mb-4">Design Excellence</h3>
              <p className="text-gray-600">Beautiful, intuitive interfaces that prioritize user experience and accessibility.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm card-hover">
              <div className="feature-icon bg-purple-100 text-purple-600">
                <i className="fas fa-code"></i>
              </div>
              <h3 className="text-xl font-semibold mb-4">Technical Innovation</h3>
              <p className="text-gray-600">Cutting-edge solutions built with the latest technologies and best practices.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm card-hover">
              <div className="feature-icon bg-green-100 text-green-600">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3 className="text-xl font-semibold mb-4">Strategic Growth</h3>
              <p className="text-gray-600">Data-driven approaches that drive engagement, conversion, and business growth.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Process</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">A collaborative approach that transforms ideas into exceptional digital products</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="experience-card text-center p-6">
              <div className="w-20 h-20 mx-auto bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 text-2xl font-bold mb-4">1</div>
              <h3 className="text-xl font-semibold mb-2">Discover</h3>
              <p className="text-gray-600">We research your market, users, and goals to build a solid foundation.</p>
            </div>
            <div className="experience-card text-center p-6">
              <div className="w-20 h-20 mx-auto bg-purple-100 rounded-full flex items-center justify-center text-purple-600 text-2xl font-bold mb-4">2</div>
              <h3 className="text-xl font-semibold mb-2">Design</h3>
              <p className="text-gray-600">We create intuitive, beautiful interfaces focused on user experience.</p>
            </div>
            <div className="experience-card text-center p-6">
              <div className="w-20 h-20 mx-auto bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-2xl font-bold mb-4">3</div>
              <h3 className="text-xl font-semibold mb-2">Develop</h3>
              <p className="text-gray-600">We build robust, scalable solutions using modern technologies.</p>
            </div>
            <div className="experience-card text-center p-6">
              <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center text-green-600 text-2xl font-bold mb-4">4</div>
              <h3 className="text-xl font-semibold mb-2">Deliver</h3>
              <p className="text-gray-600">We ensure seamless launch and provide ongoing support.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="stat-card text-center p-6 rounded-lg border border-gray-100 ">
              <div className="text-4xl font-bold text-indigo-600 mb-2">12+</div>
              <div className="text-gray-600">Projects Completed</div>
            </div>
            <div className="stat-card text-center p-6 rounded-lg border border-gray-100 ">
              <div className="text-4xl font-bold text-indigo-600 mb-2">98%</div>
              <div className="text-gray-600">Client Satisfaction</div>
            </div>
            <div className="stat-card text-center p-6 rounded-lg border border-gray-100 ">
              <div className="text-4xl font-bold text-indigo-600 mb-2">2+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Featured Work</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">Explore our recent projects that showcase our design and development expertise</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="experience-card group overflow-hidden rounded-2xl shadow-lg">
              <div className="h-64 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                     alt="Finance Dashboard" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"/>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Financial Dashboard</h3>
                <p className="text-gray-600 mb-4">A comprehensive financial management platform with real-time analytics.</p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-indigo-100 text-indigo-800 text-xs px-3 py-1 rounded-full">UI/UX Design</span>
                  <span className="bg-indigo-100 text-indigo-800 text-xs px-3 py-1 rounded-full">React</span>
                  <span className="bg-indigo-100 text-indigo-800 text-xs px-3 py-1 rounded-full">Data Visualization</span>
                </div>
              </div>
            </div>
            
            <div className="experience-card group overflow-hidden rounded-2xl shadow-lg">
              <div className="h-64 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                     alt="E-commerce Platform" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"/>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">E-commerce Platform</h3>
                <p className="text-gray-600 mb-4">A modern online shopping experience with seamless checkout flow.</p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-indigo-100 text-indigo-800 text-xs px-3 py-1 rounded-full">E-commerce</span>
                  <span className="bg-indigo-100 text-indigo-800 text-xs px-3 py-1 rounded-full">Next.js</span>
                  <span className="bg-indigo-100 text-indigo-800 text-xs px-3 py-1 rounded-full">Payment Integration</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <button className="bg-white text-indigo-600 border border-indigo-600 px-6 py-3 rounded-md font-medium hover:bg-indigo-50 transition-colors">
              View All Projects
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Client Testimonials</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">What our clients say about working with us</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="testimonial-card bg-white p-6 rounded-2xl shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold mr-4">JD</div>
                <div>
                  <h4 className="font-semibold">John Doe</h4>
                  <p className="text-gray-500 text-sm">CEO, TechStart Inc.</p>
                </div>
              </div>
              <p className="text-gray-600">"StudioCanvas transformed our digital presence. Their attention to detail and creative solutions exceeded our expectations."</p>
            </div>
            <div className="testimonial-card bg-white p-6 rounded-2xl shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold mr-4">SM</div>
                <div>
                  <h4 className="font-semibold">Sarah Miller</h4>
                  <p className="text-gray-500 text-sm">Marketing Director, GrowthCo</p>
                </div>
              </div>
              <p className="text-gray-600">"The team's strategic approach and technical expertise helped us achieve our business goals faster than we thought possible."</p>
            </div>
            <div className="testimonial-card bg-white p-6 rounded-2xl shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold mr-4">RK</div>
                <div>
                  <h4 className="font-semibold">Robert Kim</h4>
                  <p className="text-gray-500 text-sm">Product Manager, InnovateTech</p>
                </div>
              </div>
              <p className="text-gray-600">"Working with StudioCanvas was a game-changer. They understood our vision and delivered a product that our users love."</p>
            </div>
          </div>
        </div>
      </section>

     
      
    </div>
  );
};

export default ExperiencePage;