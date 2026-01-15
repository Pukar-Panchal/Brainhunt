import { useGSAP } from "@gsap/react";
import React, { useRef } from "react";
import { gsap } from "gsap";
import AnimatedTitle from "./AnimatedTitle";

const About = () => {
  const containerRef = useRef(null);
  const clipRef = useRef(null);
  const maskRef = useRef(null);
    
  useGSAP(() => {
    const animation = gsap.to(maskRef.current, {
      height: "100vh",
      width: "100vw",
      borderRadius: 0,
      scrollTrigger: {
        trigger: clipRef.current,
        start: "top top", 
        end: "+=800",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });
  
    return () => {
      animation.scrollTrigger?.kill();
      animation.kill();
    };
  }, []);

  return (
    <div ref={containerRef} id="about" className="h-screen w-screen">
      <div className="relative mb-8 mt-36 flex flex-col items-center gap-5">

        <AnimatedTitle title="Disc<b>0</b>ver w<b>0</b>rld's largest shared adventure" conatinerClass="mt-5 !text-black text-center"/>

        <div id="clip" ref={clipRef} className="relative h-screen w-screen">
          <div
            ref={maskRef}
            id="mask-clip-path"
            className="absolute left-1/2 top-1/2 z-20 h-[60vh] w-96 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl md:w-[30vw]"
          >
            <img
              src="img/about.webp"
              className="absolute inset-0 h-full w-full object-cover"
              alt="About Zentry"
            />
          </div>
        </div>

        <div className="absolute -bottom-32 left-1/2 w-full max-w-96 -translate-x-1/2 text-center font-circular-web text-lg md:max-w-136">
          <p>The game of the games begins-your life now an epic MMORPG</p>
          <p>Zentry unites every player countless games and platforms</p>
        </div>

      </div>
    </div>
  );
};

export default About;