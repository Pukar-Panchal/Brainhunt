import React, { useEffect, useRef, useState } from "react";
import Button from "./Button";
import { TiLocationArrow } from "react-icons/ti";
import { useWindowScroll } from "react-use";
import { gsap } from "gsap";

const navbarLinks = ["About", "Home", "Contact"];
const Navbar = () => {
  const navContainerRef = useRef(null);
  const audioElementRef = useRef(null);

  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isIndicatorActive, setIsIndicatorActive] = useState(false);

  const [lastScrollY, setLastScrollY] = useState(0);
  const [navbarVisible, setIsNavbarVisible] = useState(true);

  const musicButton = () => {
    setIsAudioPlaying((prev) => !prev);
    setIsIndicatorActive((prev) => !prev);
  };

  useEffect(() => {
    if (isAudioPlaying) {
      audioElementRef.current.play();
    } else {
      audioElementRef.current.pause();
    }
  }, [isAudioPlaying]);

  const { y: currentScrollY } = useWindowScroll();

  useEffect(() => {
    if(lastScrollY === 0) {
        setIsNavbarVisible(true);
        navContainerRef.current.classList.remove("black-back-ground");
    } else if (currentScrollY > lastScrollY) {
        setIsNavbarVisible(false);
        navContainerRef.current.classList.remove("black-back-ground");
    } else if (currentScrollY < lastScrollY) {
        setIsNavbarVisible(true);
        navContainerRef.current.classList.add("black-back-ground");
    }    
    return () => {
      setLastScrollY(currentScrollY);
    }
  }, [currentScrollY, lastScrollY])

  useEffect(() => {
    gsap.to(navContainerRef.current, {
        opacity: navbarVisible ? 1 : 0,
        y: navbarVisible ? 0 : -100,
        duration: 0.2
    })
  }, [navbarVisible])

  return (
    <div
      ref={navContainerRef}
      className="fixed inset-x-0 top-4 z-50 h-16 border-none transition-all duration-700 sm:inset-x-6"
    >
      <header className="relative top-1/2 -translate-y-1/2 w-full">
        <nav className="flex size-full items-center p-4">
          <div className="flex items-center gap-7">
            <img src="/img/logo.png" alt="logo" className="w-10" />
            <Button
              id="product-button"
              title="product"
              leftIcon={<TiLocationArrow />}
              containerClass="bg-blue-50 md:flex items-center justify-center gap-1"
            />
          </div>
          <div className="absolute right-30 flex justify-between items-center">
            <div className="hidden md:block gap-2">
              {navbarLinks.map((link, index) => (
                <a
                  key={index}
                  className="nav-hover-btn text-white"
                  href={`#${link.toLowerCase()}`}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
          <div
            className="absolute right-5 flex items-center space-x-0.5 cursor-pointer"
            onClick={musicButton}
          >
            <audio
              src="/audio/loop.mp3"
              ref={audioElementRef}
              className="hidden"
              loop
            />

            {[1, 2, 3, 4].map((bar) => (
              <div
                key={bar}
                className={`h-1.5 w-px rounded-full bg-white transition-all duration-200 ease-in-out ${
                  isIndicatorActive ? "active" : " "
                }`}
                style={{ animationDelay: `${bar * 0.1}s` }}
              ></div>
            ))}

          </div>
        </nav>
      </header>
    </div>
  );
};

export default Navbar;
