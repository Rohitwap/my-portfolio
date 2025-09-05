import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import babycare from "../assets/b1.jpg"

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const Project = () => {
  const scrollIndicatorRef = useRef(null);
  const statCardsRef = useRef(null);
  const testimonialCardsRef = useRef(null);
  const logoAnimationsRef = useRef([]);
  const cardHoversRef = useRef([]);

  // Add ref to logo animations array
  const addToLogoAnimationsRef = (el) => {
    if (el && !logoAnimationsRef.current.includes(el)) {
      logoAnimationsRef.current.push(el);
    }
  };

  // Add ref to card hovers array
  const addToCardHoversRef = (el) => {
    if (el && !cardHoversRef.current.includes(el)) {
      cardHoversRef.current.push(el);
    }
  };

  useEffect(() => {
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

    // Logo animation
    gsap.to(logoAnimationsRef.current, {
      scrollTrigger: {
        trigger: logoAnimationsRef.current[0],
        start: 'top 90%',
        toggleActions: 'play none none none'
      },
      opacity: 1,
      x: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'power3.out'
    });

    // Add hover animation to cards
    cardHoversRef.current.forEach(card => {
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
      // Clean up event listeners
      cardHoversRef.current.forEach(card => {
        card.removeEventListener('mouseenter', () => {});
        card.removeEventListener('mouseleave', () => {});
      });
    };
  }, []);

  return (
    <div className="project">
      {/* Scroll indicator */}
      <div ref={scrollIndicatorRef} className="scroll-indicator"></div>

      {/* Navigation */}
      <nav className="fixed w-full shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <span className="text-indigo-600 font-bold text-2xl">NexusPrime</span>
              </div>
              <div className="hidden md:ml-10 md:flex md:space-x-8">
                <a href="#stock-trade" className="text-gray-600 hover:text-indigo-600 px-3 py-2 text-sm font-medium">Stock Trade</a>
                <a href="#ecommerce" className="text-gray-600 hover:text-indigo-600 px-3 py-2 text-sm font-medium">Organic E-Commerce</a>
                <a href="#baby-care" className="text-gray-600 hover:text-indigo-600 px-3 py-2 text-sm font-medium">Baby Care School</a>
                <a href="#it-training" className="text-gray-600 hover:text-indigo-600 px-3 py-2 text-sm font-medium">IT Training</a>
              </div>
            </div>
            <div className="flex items-center">
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-gradient pt-32 pb-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">All-in-One MERN Stack Platform</h1>
            <p className="text-xl max-w-3xl mx-auto mb-10">Integrated solutions for stock trading, e-commerce, education, and IT training in one powerful platform.</p>
            <div className="flex justify-center space-x-4">
              <button className="bg-white text-indigo-600 px-6 py-3 rounded-md font-medium hover:bg-gray-100 transition-colors">
                Explore Features
              </button>
              <button className="bg-indigo-500 bg-opacity-20 text-white px-6 py-3 rounded-md font-medium hover:bg-opacity-30 transition-colors">
                Live Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={statCardsRef} className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="stat-card text-center p-6 rounded-lg border border-gray-100 shadow-sm">
              <div className="text-4xl font-bold text-indigo-600 mb-2">10K+</div>
              <div className="text-gray-600">Active Users</div>
            </div>
            <div className="stat-card text-center p-6 rounded-lg border border-gray-100 shadow-sm">
              <div className="text-4xl font-bold text-indigo-600 mb-2">95%</div>
              <div className="text-gray-600">Satisfaction Rate</div>
            </div>
            <div className="stat-card text-center p-6 rounded-lg border border-gray-100 shadow-sm">
              <div className="text-4xl font-bold text-indigo-600 mb-2">24/7</div>
              <div className="text-gray-600">Support</div>
            </div>
            <div className="stat-card text-center p-6 rounded-lg border border-gray-100 shadow-sm">
              <div className="text-4xl font-bold text-indigo-600 mb-2">4-in-1</div>
              <div className="text-gray-600">Integrated Platforms</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stock Trade Section */}
      <section id="stock-trade" className="py-20 border-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Stock Trade Platform</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">Real-time trading with advanced portfolio management and secure transactions</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-8">
                <div className="feature-icon bg-blue-100 text-blue-600">
                  <i className="fas fa-chart-line"></i>
                </div>
                <h3 className="text-xl font-semibold mb-2">Real-Time Market Data</h3>
                <p className="text-gray-600">Get live stock prices, market trends, and analytics to make informed trading decisions.</p>
              </div>
              <div className="mb-8">
                <div className="feature-icon bg-green-100 text-green-600">
                  <i className="fas fa-shield-alt"></i>
                </div>
                <h3 className="text-xl font-semibold mb-2">Secure Transactions</h3>
                <p className="text-gray-600">Bank-level security for all transactions with encryption and multi-factor authentication.</p>
              </div>
              <div>
                <div className="feature-icon bg-purple-100 text-purple-600">
                  <i className="fas fa-chart-pie"></i>
                </div>
                <h3 className="text-xl font-semibold mb-2">Portfolio Management</h3>
                <p className="text-gray-600">Track your investments, analyze performance, and optimize your portfolio with advanced tools.</p>
              </div>
            </div>
            <div ref={addToCardHoversRef} className="bg-white p-8 rounded-2xl shadow-lg card-hover">
              <img src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="Stock Trading Dashboard" className="rounded-xl mb-6" />
              <h3 className="text-xl font-semibold mb-4">Advanced Trading Dashboard</h3>
              <p className="text-gray-600 mb-4">Our intuitive dashboard provides everything you need for successful trading in one place.</p>
              <button className="bg-indigo-600 text-white px-5 py-2 rounded-md font-medium">Explore Features</button>
            </div>
          </div>
        </div>
      </section>

      {/* Organic E-Commerce Section */}
      <section id="ecommerce" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Organic E-Commerce</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">Natural products, seamless shopping experience, and fast delivery</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div ref={addToCardHoversRef} className="bg-white p-8 rounded-2xl shadow-lg card-hover order-2 lg:order-1">
              <img src="https://images.unsplash.com/photo-1550147760-44c9966d6bc7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="Organic Products" className="rounded-xl mb-6" />
              <h3 className="text-xl font-semibold mb-4">Natural & Organic Products</h3>
              <p className="text-gray-600 mb-4">Carefully sourced organic products for health-conscious customers.</p>
              <button className="bg-green-600 text-white px-5 py-2 rounded-md font-medium">Shop Now</button>
            </div>
            <div className="order-1 lg:order-2">
              <div className="mb-8">
                <div className="feature-icon bg-green-100 text-green-600">
                  <i className="fas fa-shopping-cart"></i>
                </div>
                <h3 className="text-xl font-semibold mb-2">Product Catalog</h3>
                <p className="text-gray-600">Browse hundreds of organic products with detailed descriptions and customer reviews.</p>
              </div>
              <div className="mb-8">
                <div className="feature-icon bg-yellow-100 text-yellow-600">
                  <i className="fas fa-credit-card"></i>
                </div>
                <h3 className="text-xl font-semibold mb-2">Secure Checkout</h3>
                <p className="text-gray-600">Multiple payment options with SSL encryption for safe and secure transactions.</p>
              </div>
              <div>
                <div className="feature-icon bg-blue-100 text-blue-600">
                  <i className="fas fa-truck"></i>
                </div>
                <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
                <p className="text-gray-600">Quick shipping with real-time tracking for all orders.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Baby Care School Section */}
      <section id="baby-care" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Tech-Soft Baby Care School</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">Early childhood education with technology integration and parent involvement</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-8">
                <div className="feature-icon bg-pink-100 text-pink-600">
                  <i className="fas fa-book-open"></i>
                </div>
                <h3 className="text-xl font-semibold mb-2">Course Listings</h3>
                <p className="text-gray-600">Age-appropriate courses designed to stimulate learning and development.</p>
              </div>
              <div className="mb-8">
                <div className="feature-icon  text-purple-600">
                  <i className="fas fa-user-graduate"></i>
                </div>
                <h3 className="text-xl font-semibold mb-2">Enrollment Process</h3>
                <p className="text-gray-600">Simple online enrollment with personalized guidance for new parents.</p>
              </div>
              <div>
                <div className="feature-icon  text-blue-600">
                  <i className="fas fa-comments"></i>
                </div>
                <h3 className="text-xl font-semibold mb-2">Parent-Teacher Communication</h3>
                <p className="text-gray-600">Stay connected with teachers through our dedicated communication platform.</p>
              </div>
            </div>
            <div ref={addToCardHoversRef} className=" p-8 rounded-2xl shadow-lg card-hover">
              <img src={babycare} alt="Baby Care School" className="rounded-xl mb-6" />
              <h3 className="text-xl font-semibold mb-4">Interactive Learning Environment</h3>
              <p className="text-gray-600 mb-4">Our facilities are designed to provide a safe and stimulating environment for early learning.</p>
              <button className="bg-pink-500 text-white px-5 py-2 rounded-md font-medium">Learn More</button>
            </div>
          </div>
        </div>
      </section>

      {/* IT Training Section */}
      <section id="it-training" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Samaura Academy IT Training</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">Professional IT training with certification and career support</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div ref={addToCardHoversRef} className="bg-white p-8 rounded-2xl shadow-lg card-hover order-2 lg:order-1">
              <img src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="IT Training" className="rounded-xl mb-6" />
              <h3 className="text-xl font-semibold mb-4">Professional Certification Programs</h3>
              <p className="text-gray-600 mb-4">Industry-recognized certifications to advance your IT career.</p>
              <button className="bg-indigo-600 text-white px-5 py-2 rounded-md font-medium">View Courses</button>
            </div>
            <div className="order-1 lg:order-2">
              <div className="mb-8">
                <div className="feature-icon bg-red-100 text-red-600">
                  <i className="fas fa-laptop-code"></i>
                </div>
                <h3 className="text-xl font-semibold mb-2">Course Management</h3>
                <p className="text-gray-600">Comprehensive learning management system for tracking progress and materials.</p>
              </div>
              <div className="mb-8">
                <div className="feature-icon bg-blue-100 text-blue-600">
                  <i className="fas fa-chart-line"></i>
                </div>
                <h3 className="text-xl font-semibold mb-2">Progress Tracking</h3>
                <p className="text-gray-600">Monitor your learning journey with detailed analytics and performance metrics.</p>
              </div>
              <div>
                <div className="feature-icon bg-green-100 text-green-600">
                  <i className="fas fa-certificate"></i>
                </div>
                <h3 className="text-xl font-semibold mb-2">Certification Issuance</h3>
                <p className="text-gray-600">Earn verified digital certificates upon completion of courses.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">What Our Users Say</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">Hear from our satisfied customers across all platforms</p>
          </div>
          
          <div ref={testimonialCardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="testimonial-card bg-white p-6 rounded-2xl shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold mr-4">JD</div>
                <div>
                  <h4 className="font-semibold">John Doe</h4>
                  <p className="text-gray-500 text-sm">Stock Trader</p>
                </div>
              </div>
              <p className="text-gray-600">"The real-time data and analytics have completely transformed how I trade. My portfolio has grown 35% since I started using this platform."</p>
            </div>
            <div className="testimonial-card bg-white p-6 rounded-2xl shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold mr-4">SM</div>
                <div>
                  <h4 className="font-semibold">Sarah Miller</h4>
                  <p className="text-gray-500 text-sm">Organic Shop Customer</p>
                </div>
              </div>
              <p className="text-gray-600">"I love the quality of products and the seamless shopping experience. Delivery is always prompt, and the products are fresh."</p>
            </div>
            <div className="testimonial-card bg-white p-6 rounded-2xl shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold mr-4">RK</div>
                <div>
                  <h4 className="font-semibold">Robert Kim</h4>
                  <p className="text-gray-500 text-sm">IT Student</p>
                </div>
              </div>
              <p className="text-gray-600">"The courses at Samaura Academy are top-notch. I landed a job as a developer just 3 months after completing the Full Stack program."</p>
            </div>
          </div>
        </div>
      </section>

      

     
    </div>
  );
};

export default Project;