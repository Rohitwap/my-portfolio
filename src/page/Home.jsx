import React, { useRef, useState } from 'react'

const Home = () => {
  const headingref = useRef(null);
  const containerRef = useRef(null);
  const growingSpan = useRef(null);
  const [showCanvas, setShowCanvas] = useState(false);
  
  const radius = 100; // Define radius for circular text
  const characters = "SCROLL DOWN • SCROLL DOWN • ".split("");

  return (
    <>
      <div className="textcontainer w-full px-[20%]">
        <div className="text w-[50%]">
          <h3 className="text-4xl leading-[1.2]">
            Hey, Rohit Kumar Chouhan
            <br />
            MERN Stack Developer (Full Stack Developer)
          </h3>
          <p className="text-lg w-[80%] mt-10 font-normal">
            I'm a dedicated MERN Stack Developer with over two years of hands-on experience in the entire web development lifecycle, from concept and design to deployment and maintenance. I thrive on solving complex problems with clean, efficient code.
          </p>
          <p className="text-md mt-10">scroll</p>
        </div>
      </div>
      <div className="w-full absolute bottom-0 left-0">
        <h1
          ref={headingref}
          className="text-[17rem] font-normal tracking-tight leading-none pl-5"
        >
          PORTFOLIO
        </h1>
      </div>
      <style>
        {`
          .container {
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            background-color: transparent;
            font-family: Arial, sans-serif;
          }

          .circular-text-container {
            position: relative;
            width: ${radius * 2 + 40}px;
            height: ${radius * 2 + 40}px;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .spin-animation {
            position: absolute;
            width: 100%;
            height: 100%;
            animation: spin 15s linear infinite;
          }

          @keyframes spin {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }

          .char {
            position: absolute;
            font-size: 14px;
            font-weight: bold;
            color: inherit;
            left: 50%;
            top: 0;
            transform-origin: bottom center;
            height: ${radius}px;
          }
        `}
      </style>
      <div className="circular-text-container">
        <div className="spin-animation">
          {characters.map((char, index) => {
            const angle = (index / characters.length) * 360;
            return (
              <span
                key={index}
                className="char"
                style={{
                  transform: `rotate(${angle}deg)`,
                }}
              >
                {char}
              </span>
            );
          })}
        </div>
      </div>
      <div className="w-full relative h-screen mt-32 px-10">
        {showCanvas &&
          data[1]?.map((canvasdets, index) => (
            <Canvas key={index} details={canvasdets} />
          ))}
        <div ref={containerRef} className="min-h-screen">
          <span 
            ref={growingSpan} 
            className="fixed rounded-full bg-white transform -translate-x-1/2 -translate-y-1/2 pointer-events-none" 
            style={{scale: 0}}
          ></span>
        </div>
      </div>
    </>
  )
}

export default Home