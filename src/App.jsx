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

function App() {
  const [showCanvas, setShowCanvas] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const headingref = useRef(null);
  const growingSpan = useRef(null);
  const [radius] = useState(100); // Added radius state
  const [characters] = useState("SCROLL DOWN • SCROLL DOWN • ".split("")); // Added characters state

  useEffect(() => {
    // Initialize mobile state
    setIsMobile(window.innerWidth <= 768);
    
    // Initialize locomotive scroll with error handling
    try {
      const locomotiveScroll = new LocomotiveScroll();
    } catch (error) {
      console.error("Failed to initialize LocomotiveScroll:", error);
    }

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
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
              scale: 1000,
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

  return (
    <>
      <span
        ref={growingSpan}
        className="growing rounded-full block fixed top-[-20px] left-[-20px] w-5 h-5"
      ></span>
      <div className="w-full relative min-h-screen font-['Helvetica_Now_Display']">
        {showCanvas && data[0]?.map((canvasdets, index) => (
          <Canvas key={index} details={canvasdets} />
        ))}
        <div className="w-full relative z-[1] h-screen">
          <nav className="w-full p-4 md:p-8 flex flex-col md:flex-row justify-between items-center z-50 fixed top-0 left-0">
            <div className="brand text-xl md:text-2xl font-md mb-4 md:mb-0">PORTFOLIO</div>
            <div className={`links flex ${isMobile ? 'flex-col' : ''} gap-4 md:gap-10`}>
              {["Home", "About", "Project", "Exprience"].map((link, index) => (
                <a
                  key={index}
                  href={`#${link.toLowerCase()}`}
                  className="text-sm md:text-md hover:text-gray-300"
                >
                  {link}
                </a>
              ))}
            </div>
          </nav>
          <div className="textcontainer w-full px-4 md:px-[20%] mt-8 md:mt-0">
            <div className="text w-full md:w-[50%]">
              <h3 className="text-2xl md:text-4xl leading-[1.2]">
                Hey, Rohit Kumar Chouhan
                <br />
                MERN Stack Developer (Full Stack Developer)
              </h3>
              <p className="text-base md:text-lg w-full md:w-[80%] mt-6 md:mt-10 font-normal">
                I'm a dedicated MERN Stack Developer with over two years of hands-on experience in the entire web development lifecycle, from concept and design to deployment and maintenance. I thrive on solving complex problems with clean, efficient code.
              </p>
              <p className="text-sm md:text-md mt-6 md:mt-10">Click</p>
            </div>
          </div>
          <div className="w-full absolute bottom-0 left-0">
            <h1
              ref={headingref}
              className="text-6xl md:text-[17rem] font-normal tracking-tight leading-none pl-2 md:pl-5"
            >
              PORTFOLIO
            </h1>
          </div>
        </div>
      </div>

      <div className="w-full relative min-h-screen mt-16 md:mt-32 px-4 md:px-10">
        {showCanvas && data[1]?.map((canvasdets, index) => (
          <Canvas key={index} details={canvasdets} />
        ))}
        <h1 className="text-4xl md:text-8xl tracking-tighter">About</h1>
        <p className="text-xl md:text-4xl leading-[1.8] w-full md:w-[80%] mt-6 md:mt-10 font-light">
          I'm a dedicated MERN Stack Developer with over two years of hands-on experience in the entire web development lifecycle,
          from concept and design to deployment and maintenance. I thrive on solving complex problems with clean, efficient code.
        </p>
        <About/>
      </div>

      <div className="w-full relative min-h-screen mt-32 md:mt-[7rem] px-4 md:px-10">
        {showCanvas && data[1]?.map((canvasdets, index) => (
          <Canvas key={index} details={canvasdets} />
        ))}
        <h1 className="text-4xl md:text-8xl tracking-tighter">Project</h1>
        <p className="text-xl md:text-4xl leading-[1.8] w-full md:w-[80%] mt-6 md:mt-10 font-light">
          Welcome to my project showcase! I've crafted a diverse portfolio of innovative web applications using cutting-edge technologies. From responsive e-commerce platforms to real-time collaboration tools, each project demonstrates my passion for creating seamless user experiences.
        </p>
        <Project/>
      </div>

      <div className="w-full relative min-h-screen mt-32 md:mt-[10rem] px-4 md:px-10">
        {showCanvas && data[1]?.map((canvasdets, index) => (
          <Canvas key={index} details={canvasdets} />
        ))}
        <h1 className="text-4xl md:text-8xl tracking-tighter">Experience</h1>
        <p className="text-xl md:text-4xl leading-[1.8] w-full md:w-[80%] mt-6 md:mt-10 font-light">
          Throughout my professional journey, I've gained valuable experience working on diverse projects and technologies. As a MERN Stack Developer at various organizations, I've led development teams and delivered high-quality web applications.
        </p>
        <Exprience/>
      </div>

      <div className="w-full relative min-h-screen mt-32 md:mt-[15rem] px-4 md:px-10">
        {showCanvas && data[1]?.map((canvasdets, index) => (
          <Canvas key={index} details={canvasdets} />
        ))}
        <h1 className="text-4xl md:text-8xl tracking-tighter">Contact</h1>
        <p className="text-xl md:text-4xl leading-[1.8] w-full md:w-[80%] mt-6 md:mt-10 font-light">
          Let's connect! I'm always excited to discuss new opportunities, collaborate on interesting projects, or simply chat about web development.
          Feel free to reach out at rohitraj@email.com.
        </p>
        <Contact/>
      </div>

      <div className="w-full relative min-h-screen md:mt-[18rem] px-4 md:px-10">
        {showCanvas && data[1]?.map((canvasdets, index) => (
          <Canvas key={index} details={canvasdets} />
        ))}
        <Footer/>
      </div>
    </>
  );
}

export default App;