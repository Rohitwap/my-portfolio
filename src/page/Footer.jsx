import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaHeart, FaCode, FaDatabase, FaReact } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-indigo-900 to-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Branding and description */}
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Rohit Kumar Chouhan
            </h3>
            <p className="text-gray-300 mt-3 text-lg">
              Passionate MERN Stack Developer crafting seamless web experiences.
            </p>
            <div className="flex items-center justify-center md:justify-start space-x-4 mt-4 text-indigo-300">
              <FaCode size={20} />
              <FaDatabase size={20} />
              <FaReact size={20} />
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="hover:text-indigo-300 transition">About</a></li>
              <li><a href="#projects" className="hover:text-indigo-300 transition">Projects</a></li>
              <li><a href="#skills" className="hover:text-indigo-300 transition">Skills</a></li>
              <li><a href="#contact" className="hover:text-indigo-300 transition">Contact</a></li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="text-center md:text-right">
            <h4 className="text-xl font-semibold mb-4">Connect</h4>
            <div className="flex justify-center md:justify-end space-x-5">
              <a 
                href="https://github.com/Rohitwap" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-indigo-300 hover:scale-110 transform transition-all duration-300"
                aria-label="GitHub"
              >
                <FaGithub size={28} />
              </a>
              <a 
                href="https://www.linkedin.com/in/rohit-kumar-chouhan-4765ab184/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-indigo-300 hover:scale-110 transform transition-all duration-300"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={28} />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-indigo-300 hover:scale-110 transform transition-all duration-300"
                aria-label="Twitter"
              >
                <FaTwitter size={28} />
              </a>
              <a 
                href="mailto:rohitraj051@gmail.com"
                className="text-gray-300 hover:text-indigo-300 hover:scale-110 transform transition-all duration-300"
                aria-label="Email"
              >
                <FaEnvelope size={28} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400 mb-4 md:mb-0">
            © {currentYear} Rohit Kumar Chouhan. All rights reserved.
          </p>
          <p className="text-sm text-gray-400 flex items-center">
            Made with <FaHeart className="text-red-500 mx-2 animate-pulse" /> using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;