import React, { useEffect, useRef, useState } from "react";
import Button from "../Components/Button";
import { TiLocationArrow } from "react-icons/ti";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";


const Hero = () => {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(1);
  const [hasClicked, setHasClicked] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loadedVideo, setLoadedVideo] = useState(0);
  const totalVideo = 3;
  const nextVideoRef = useRef(null);
  const getVideoSrc = (index) => `/videos/hero-${index}.mp4`;
  const upcomingVideoLoop = (currentVideoIndex % totalVideo) + 1;

  const handleMiniVideoPlayer = () => {
    setHasClicked(true);

    setCurrentVideoIndex(upcomingVideoLoop);
  };

  const handleVideoLoad = () => {
    setLoadedVideo((preVideo) => preVideo + 1);
  };
  
  useGSAP(() => {
    if(hasClicked) {
      gsap.set('#next-video-main-video', {visibility: 'visible'}),
      gsap.to('#next-video-main-video', {
        transformOrigin: 'center center',
        scale: 1,
        width: '100%',
        height: '100%',
        duration: 1,
        ease: 'power1.inOut',
        onStart: () => nextVideoRef.current.play(),
      }),
      gsap.from('#current-video-inner-video', {
        transformOrigin: 'center center',
        scale: 0,
        duration: 1.5,
        ease: 'power1.inOut',
      })
    }
  }, {dependencies: [currentVideoIndex], revertOnUpdate: true})

  return (
    <div className="relative h-dvh w-screen overflow-x-hidden">
      <div
        id="video-frame"
        className="relative h-dvh w-screen z-10  bg-blue-75 overflow-hidden"
      >
        <div>
          <div
            id="innerSmallVideo"
            className="polygon(0 0, 100% 0, 100% 100%, 0 100%) absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%] z-50 size-64 cursor-pointer rounded-lg overflow-hidden "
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

          <video
            ref={nextVideoRef}
            src={getVideoSrc(currentVideoIndex)}
            loop
            muted
            autoPlay
            id="next-video-main-video"
            className="absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%] z-20 size-64 invisible origin-center object-cover object-center"
            onLoadedData={handleVideoLoad}
          />

          <video
            ref={nextVideoRef}
            src={getVideoSrc(
              currentVideoIndex === totalVideo - 1 ? 1 : currentVideoIndex
            )}
            loop
            muted
            autoPlay
            className="absolute top-0 left-0 size-full object-cover object-center"
            onLoadedData={handleVideoLoad}
          />
        </div>

        <h1 className="uppercase text-[#DFDFF2] sm:right-10 sm:text-7xl md:text-9xl lg:text-[8rem] absolute bottom-5 right-5 z-40 font-[zentry-regular]">
          G<b>a</b>ming
        </h1>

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
      <h1 className="uppercase text-black sm:right-10 sm:text-7xl md:text-9xl lg:text-[10rem] absolute bottom-5 right-5 font-[zentry-regular]">
        G<b>a</b>ming
      </h1>
    </div>
  );
};

export default Hero;
