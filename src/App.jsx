import React from "react";
import "./index.css";
import Canvas from "../Canvas";
import data from "../data";
import LocomotiveScroll from "locomotive-scroll";
import { useEffect, useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Circ, Expo } from "gsap/all";
import About from "./page/About";
import Project from "./page/Project";
import Exprience from "./page/Exprience";
import Contact from "./page/Contact";
import Footer from "./page/Footer";
import { FaBars, FaTimes } from "react-icons/fa"; // Hamburger and close icons

function App() {
  const [showCanvas, setShowCanvas] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false); // State for navbar toggle
  const headingref = useRef(null);
  const growingSpan = useRef(null);
  const [radius] = useState(100);
  const [characters] = useState("SCROLL DOWN • SCROLL DOWN • ".split(""));

  useEffect(() => {
    const checkDeviceType = () => {
      const width = window.innerWidth;
      setIsMobile(width <= 768);
      setIsTablet(width > 768 && width <= 1024);
      // Close navbar on resize to avoid issues
      if (width > 768) setIsNavOpen(false);
    };

    checkDeviceType();

    try {
      const locomotiveScroll = new LocomotiveScroll({
        smooth: true,
        smartphone: { smooth: true },
        tablet: { smooth: true },
      });
    } catch (error) {
      console.error("Failed to initialize LocomotiveScroll:", error);
    }

    window.addEventListener("resize", checkDeviceType);
    return () => window.removeEventListener("resize", checkDeviceType);
  }, []);

  useEffect(() => {
    if (!headingref.current || !growingSpan.current) return;

    const handleClick = (e) => {
      setShowCanvas((prevShowCanvas) => {
        if (!prevShowCanvas) {
          try {
            gsap.set(growingSpan.current, {
              top: e.clientY,
              left: e.clientX,
            });

            gsap.to("body", {
              color: "#000",
              backgroundColor: "#fd2c2a",
              duration: 1.2,
              ease: "power2.inOut",
            });

            gsap.to(growingSpan.current, {
              scale: window.innerWidth <= 768 ? 500 : 1000,
              duration: 2,
              ease: "power2.inOut",
              onComplete: () => {
                gsap.set(growingSpan.current, {
                  scale: 0,
                  clearProps: "all",
                });
              },
            });
          } catch (error) {
            console.error("Animation error:", error);
          }
        } else {
          try {
            gsap.to("body", {
              color: "#fff",
              backgroundColor: "#000",
              duration: 1.2,
              ease: "power2.inOut",
            });
          } catch (error) {
            console.error("Animation error:", error);
          }
        }
        return !prevShowCanvas;
      });
    };

    const headingElement = headingref.current;
    headingElement.addEventListener("click", handleClick);

    return () => {
      if (headingElement) {
        headingElement.removeEventListener("click", handleClick);
      }
    };
  }, []);

  // Toggle navbar open/close
  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  // Close navbar when a link is clicked
  const handleLinkClick = () => {
    setIsNavOpen(false);
  };

  return (
    <>
      <span
        ref={growingSpan}
        className="growing rounded-full block fixed top-[-20px] left-[-20px] w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-10 lg:h-10"
      ></span>
      <div className="w-full relative min-h-screen font-['Helvetica_Now_Display'] xs:min-h-[100vh] sm:min-h-[100vh] md:min-h-[100vh] lg:min-h-[100vh]">
        {showCanvas &&
          data[0]?.map((canvasdets, index) => (
            <Canvas
              key={index}
              details={canvasdets}
              className="w-full h-full xs:w-full xs:h-full sm:w-full sm:h-full md:w-full md:h-full lg:w-full lg:h-full"
            />
          ))}
        <div className="w-full relative z-[1] h-screen">
          <nav className="w-full p-3 xs:p-4 sm:p-6 md:p-8 flex flex-col md:flex-row justify-between items-center z-50 fixed top-0 left-0 backdrop-blur-sm">
            <div className="flex justify-between items-center w-full md:w-auto">
              <div className="brand text-base xs:text-lg sm:text-xl md:text-2xl lg:text-3xl font-md mb-3 md:mb-0">
                PORTFOLIO
              </div>
              {/* Hamburger Icon */}
              {(isMobile || isTablet) && (
                <button onClick={toggleNav} className="text-xl md:hidden">
                  {isNavOpen ? <FaTimes /> : <FaBars />}
                </button>
              )}
            </div>
            {/* Navigation Links */}
            <div
              className={`links flex ${
                isMobile || isTablet
                  ? `flex-col absolute top-[60px] left-0 w-full bg-black ${
                      isNavOpen ? "block" : "hidden"
                    } p-4`
                  : "flex-row"
              } gap-2 xs:gap-3 sm:gap-4 md:gap-8 lg:gap-10 transition-all duration-300`}
            >
              {["Home", "About", "Project", "Exprience"].map((link, index) => (
                <a
                  key={index}
                  href={`#${link.toLowerCase()}`}
                  className="text-[10px] xs:text-xs sm:text-sm md:text-base lg:text-lg hover:text-gray-300 transition-colors"
                  onClick={handleLinkClick}
                >
                  {link}
                </a>
              ))}
            </div>
          </nav>
          <div className="textcontainer w-full px-3 xs:px-4 sm:px-8 md:px-[15%] lg:px-[20%] mt-16 xs:mt-20 sm:mt-24 md:mt-32 lg:mt-40">
            <div className="text w-full xs:w-[80%] sm:w-[70%] md:w-[60%] lg:w-[50%]">
              <h3 className="text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-[1.2]">
                Hey, Rohit Kumar Chouhan
                <br />
                MERN Stack Developer (Full Stack Developer)
              </h3>
              <p className="text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl w-full sm:w-[90%] md:w-[85%] lg:w-[80%] mt-3 xs:mt-4 sm:mt-6 md:mt-8 lg:mt-10 font-normal">
                I'm a dedicated MERN Stack Developer with over two years of hands-on experience in the entire web development lifecycle, from concept and design to deployment and maintenance. I thrive on solving complex problems with clean, efficient code.
              </p>
              <p className="text-[10px] xs:text-xs sm:text-sm md:text-base lg:text-lg mt-3 xs:mt-4 sm:mt-6 md:mt-8 lg:mt-10">Click</p>
            </div>
          </div>
          <div className="w-full absolute bottom-0 left-0">
            <h1
              ref={headingref}
              className="text-3xl xs:text-4xl sm:text-6xl md:text-[12rem] lg:text-[17rem] font-normal tracking-tight leading-none pl-2 sm:pl-3 md:pl-4 lg:pl-5"
            >
              PORTFOLIO
            </h1>
          </div>
        </div>
      </div>

      <div className="w-full relative min-h-screen mt-12 sm:mt-16 md:mt-32 px-4 sm:px-6 md:px-10">
        {showCanvas &&
          data[1]?.map((canvasdets, index) => (
            <Canvas key={index} details={canvasdets} />
          ))}
        <h1 className="text-3xl sm:text-4xl md:text-8xl tracking-tighter">About</h1>
        <p className="text-lg sm:text-xl md:text-4xl leading-[1.8] w-full md:w-[80%] mt-4 sm:mt-6 md:mt-10 font-light">
          I'm a dedicated MERN Stack Developer with over two years of hands-on experience in the entire web development lifecycle,
          from concept and design to deployment and maintenance. I thrive on solving complex problems with clean, efficient code.
        </p>
        <About />
      </div>

      <div className="w-full relative min-h-screen mt-24 sm:mt-32 md:mt-[7rem] px-4 sm:px-6 md:px-10">
        {showCanvas &&
          data[1]?.map((canvasdets, index) => (
            <Canvas key={index} details={canvasdets} />
          ))}
        <h1 className="text-3xl sm:text-4xl md:text-8xl tracking-tighter">Project</h1>
        <p className="text-lg sm:text-xl md:text-4xl leading-[1.8] w-full md:w-[80%] mt-4 sm:mt-6 md:mt-10 font-light">
          Welcome to my project showcase! I've crafted a diverse portfolio of innovative web applications using cutting-edge technologies. From responsive e-commerce platforms to real-time collaboration tools, each project demonstrates my passion for creating seamless user experiences.
        </p>
        <Project />
      </div>

      <div className="w-full relative min-h-screen mt-24 sm:mt-32 md:mt-[10rem] px-4 sm:px-6 md:px-10">
        {showCanvas &&
          data[1]?.map((canvasdets, index) => (
            <Canvas key={index} details={canvasdets} />
          ))}
        <h1 className="text-3xl sm:text-4xl md:text-8xl tracking-tighter">Experience</h1>
        <p className="text-lg sm:text-xl md:text-4xl leading-[1.8] w-full md:w-[80%] mt-4 sm:mt-6 md:mt-10 font-light">
          Throughout my professional journey, I've gained valuable experience working on diverse projects and technologies. As a MERN Stack Developer at various organizations, I've led development teams and delivered high-quality web applications.
        </p>
        <Exprience />
      </div>

      <div className="w-full relative min-h-screen mt-24 sm:mt-32 md:mt-[15rem] px-4 sm:px-6 md:px-10">
        {showCanvas &&
          data[1]?.map((canvasdets, index) => (
            <Canvas key={index} details={canvasdets} />
          ))}
        <h1 className="text-3xl sm:text-4xl md:text-8xl tracking-tighter">Contact</h1>
        <p className="text-lg sm:text-xl md:text-4xl leading-[1.8] w-full md:w-[80%] mt-4 sm:mt-6 md:mt-10 font-light">
          Let's connect! I'm always excited to discuss new opportunities, collaborate on interesting projects, or simply chat about web development.
          Feel free to reach out at rohitraj@email.com.
        </p>
        <Contact />
      </div>

      <div className="w-full relative min-h-screen mt-24 sm:mt-32 md:mt-[18rem] px-4 sm:px-6 md:px-10">
        {showCanvas &&
          data[1]?.map((canvasdets, index) => (
            <Canvas key={index} details={canvasdets} />
          ))}
        <Footer />
      </div>
    </>
  );
}

export default App;