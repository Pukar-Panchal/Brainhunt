import React, { useEffect, useRef, useState } from "react";
import Button from "../Components/Button";
import { TiLocationArrow } from "react-icons/ti";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(1);
  const [hasClicked, setHasClicked] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loadedVideo, setLoadedVideo] = useState(1);
  const totalVideo = 4;
  
  // Separate refs for each video to avoid conflicts
  const nextVideoRef = useRef(null);
  const mainVideoRef = useRef(null);
  const backgroundVideoRef = useRef(null);
  
  const getVideoSrc = (index) => `/videos/hero-${index}.mp4`;
  const upcomingVideoLoop = (currentVideoIndex % totalVideo) + 1;

  const handleMiniVideoPlayer = () => {
    setHasClicked(true);
    setCurrentVideoIndex(upcomingVideoLoop);
  };

  const handleVideoLoad = () => {
    setLoadedVideo((prevVideo) => prevVideo + 1);
  };

  useGSAP(
    () => {
      if (hasClicked) {
        const tl = gsap.timeline();
      
        // Animate the main video to expand
        tl.set("#next-video-main-video", { visibility: "visible" })
          tl.to("#next-video-main-video", {
            transformOrigin: "center center",
            scale: 1,
            width: "100%",
            height: "100%",
            duration: 1,
            ease: "power1.inOut",
            onStart: () => mainVideoRef.current?.play(),
          })
          tl.from("#current-video-inner-video",{
              transformOrigin: "center center",
              scale: 0,
              duration: 1.5,
              ease: "power1.inOut",
            },
            "<" // Start at the same time as previous animation
          );
  
        return () => {
          tl.kill();
        };
      }
    },
    { dependencies: [currentVideoIndex], revertOnUpdate: true }
  );

  useGSAP(() => {
    // Start with normal rectangle (full screen)
    gsap.set("#video-frame", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      borderRadius: "0% 0% 0% 0%",
    });
    
    // Animate to the polygon shape on scroll
    const animation = gsap.to("#video-frame", {
      clipPath: "polygon(14% 0%, 72% 0%, 90% 90%, 0% 100%)",
      borderRadius: "0% 0% 40% 10%",
      scrollTrigger: {
        trigger: "#video-frame",
        start: "center center", 
        end: "bottom top", 
        scrub: true,
      },
    });

    return () => {
      animation.scrollTrigger?.kill();
      animation.kill();
    };
  }, []);

  useEffect(() => {
    if (loadedVideo >= totalVideo) {
      setIsLoading(false);
    }
  }, [loadedVideo, totalVideo]);

  return (
    <div className="relative h-screen w-screen">
      {/* Loading Spinner */}
      {isLoading && (
        <div className="flex justify-center items-center absolute z-50 h-full w-screen">
          <div className="dot-spinner">
            <div className="dot-spinner__dot" />
            <div className="dot-spinner__dot" />
            <div className="dot-spinner__dot" />
            <div className="dot-spinner__dot" />
            <div className="dot-spinner__dot" />
            <div className="dot-spinner__dot" />
            <div className="dot-spinner__dot" />
            <div className="dot-spinner__dot" />
          </div>
        </div>
      )}

      {/* Main Video Container */}
      <div
        id="video-frame"
        className="relative h-full w-screen z-10 bg-blue-75 overflow-hidden"
      >
        <div>
          {/* Small Inner Video (Click to expand) */}
          <div
            id="innerSmallVideo"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 size-64 cursor-pointer rounded-lg overflow-hidden"
          >
            <div
              onClick={handleMiniVideoPlayer}
              className="origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100"
            >
              <video
                ref={nextVideoRef}
                src={getVideoSrc(upcomingVideoLoop)}
                loop
                muted
                autoPlay
                id="current-video-inner-video"
                className="size-64 origin-center object-cover object-center scale-150"
                onLoadedData={handleVideoLoad}
              />
            </div>
          </div>

          {/* Main Video (Expands when clicked) */}
          <video
            ref={mainVideoRef}
            src={getVideoSrc(currentVideoIndex)}
            loop
            muted
            autoPlay
            id="next-video-main-video"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 size-64 invisible origin-center object-cover object-center"
            onLoadedData={handleVideoLoad}
          />

          {/* Background Video */}
          <video
            ref={backgroundVideoRef}
            src={getVideoSrc(currentVideoIndex === totalVideo - 1 ? 1 : currentVideoIndex)}
            loop
            muted
            autoPlay
            className="absolute top-0 left-0 size-full object-cover object-center"
            onLoadedData={handleVideoLoad}
          />
        </div>

        {/* Overlay Text - White Version */}
        <h1 className="uppercase text-[#DFDFF2] sm:right-10 sm:text-7xl md:text-9xl lg:text-[10rem] absolute bottom-5 right-5 z-40 font-[zentry-regular]">
          G<b>a</b>ming
        </h1>

        {/* Main Content Overlay */}
        <div className="absolute top-0 left-0 size-full z-40">
          <div className="px-5 sm:px-10 mt-24">
            <h1 className="font-[zentry-regular] uppercase text-[#F0F2FA] sm:right-10 sm:text-7xl md:text-9xl lg:text-[10rem]">
              Redefin
            </h1>
            <p className="font-[robert-regular] mb-5 max-w-64 text-[#F0F2FA]">
              Enter the Metagame Layer
              <br />
              Unleash the Play Economy
            </p>
            <Button
              id="watch-trailer"
              title="Watch Trailer"
              leftIcon={<TiLocationArrow />}
              containerClass="flex justify-center items-center gap-1 bg-[#EDFF66]"
            />
          </div>
        </div>
      </div>

      {/* Background Text - Black Version */}
      <h1 className="uppercase text-black sm:right-10 sm:text-7xl md:text-9xl lg:text-[10rem] absolute bottom-5 right-5 font-[zentry-regular]">
        G<b>a</b>ming
      </h1>
    </div>
  );
};

export default Hero;