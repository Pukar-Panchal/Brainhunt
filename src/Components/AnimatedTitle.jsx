import React, { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";

gsap.registerPlugin(ScrollTrigger);
const AnimatedTitle = ({title, conatinerClass}) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const titleAnimation = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: '100 bottom',
          end: 'center bottom',
          toggleActions: 'play none none reverse',
        }
      })
      titleAnimation.to('#animate-word', {
        opacity: 1,
        ease: 'power2.inOut',
      })
    }, containerRef)
    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <>
        <h2 className='font-general text-[15px] uppercase md:text-[15px] '>Welcome to zentry</h2>
        <div ref={containerRef} className={`flex flex-col gap-1 text-[20px] uppercase text-white sm:px-32 md:text-[3rem] ${conatinerClass}`} >
          {title.split('<br />').map((line, index) => (
            <div key={index} className='flex justify-center gap-2 px-4 md:px-5'>
                {line.split(' ').map((word, i) => (
                  <span key={i} id="animate-word" className='special-font font-zentry font-black opacity-0' 
                  dangerouslySetInnerHTML={{__html: word}}/>
                ) )}
            </div>
          ))}
        </div>
    </>
  )
}

export default AnimatedTitle