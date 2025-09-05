
import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaHeart } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="border-2 border-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Branding and short description */}
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <h3 className="text-2xl font-bold text-indigo-900">Rohit kumar chouhan</h3>
            <p className="text-gray-900 mt-2">Mern Stack MERN Developer</p>
          </div>
          
          {/* Social links */}
          <div className="flex space-x-6 mb-6 md:mb-0">
            <a 
              href="https://github.com/Rohitwap" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-900 hover:text-indigo-400 transition-colors duration-300"
              aria-label="GitHub"
            >
              <FaGithub size={24} />
            </a>
            <a 
              href="https://www.linkedin.com/in/rohit-kumar-chouhan-4765ab184/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-900 hover:text-indigo-400 transition-colors duration-300"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={24} />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-900 hover:text-indigo-400 transition-colors duration-300"
              aria-label="Twitter"
            >
              <FaTwitter size={24} />
            </a>
            <a 
              href="rohitraj051@gmail.com"
              className="text-gray-900 hover:text-indigo-900 transition-colors duration-300"
              aria-label="Email"
            >
              <FaEnvelope size={24} />
            </a>
          </div>
        </div>
        
        {/* Navigation links */}
        <div className="flex flex-wrap justify-center mt-6 mb-8">
          <a href="#home" className="mx-4 text-gray-900 hover:text-white transition-colors duration-300">Home</a>
          <a href="#about" className="mx-4 text-gray-900 hover:text-white transition-colors duration-300">About</a>
          <a href="#skills" className="mx-4 text-gray-900 hover:text-white transition-colors duration-300">Skills</a>
          <a href="#projects" className="mx-4 text-gray-900 hover:text-white transition-colors duration-300">Projects</a>
          <a href="#contact" className="mx-4 text-gray-900 hover:text-white transition-colors duration-300">Contact</a>
        </div>
        
        {/* Copyright and attribution */}
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-900 mb-4 md:mb-0">
            © {currentYear} Rohit kumar chouhan. All rights reserved.
          </p>
          <p className="text-sm text-gray-500 flex items-center">
            Made with <FaHeart className="text-red-900 mx-1" /> using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;