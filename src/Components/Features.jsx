import { useRef, useState } from "react";

const BentoTilt = ({ children, className }) => {
  const [transformStyle, setStransformStyle] = useState('');
  const itemRef = useRef(null);

  const handleMouseMove = (e) => {
    if(!itemRef.current) return; 

    const{ left, top, height, width } = itemRef.current.getBoundingClientRect();

    // it gets the position of the mouse in the element and convert it into (%) 
    const relativeX = (e.clientX - left) /width;
    const relativeY = (e.clientY - top) /height;

    const tiltX  = (relativeY - 0.5) * 5;
    const tiltY = (relativeX - 0.5) * -5;

    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(0.95, 0.95, 0.95)`;

    setStransformStyle(newTransform)
  }

  const handleMouseLeave = () => {
    setStransformStyle('')
  }
 
  return (
      <div 
      ref={itemRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{transform: transformStyle}}
      >
        {children}
      </div>
  )
};

const FeatureCard = ({ src, title, description, isComingSoon, objPosition }) => {
  return (
    <div className="relative size-full">
      <video
        src={src}
        loop
        autoPlay
        muted
        className={`absolute top-0 left-0 size-full ${objPosition} object-center`}
      />

      <div className="absolute z-10 flex size-full flex-col justify-between p-5 text-[#DFDFF0]">
        <div className="">
          <h1 className="text-[25px] font-bold">{title}</h1>
          {description && (
            <p className="pt-3 max-w-64 text-xs md:text-base">{description}</p>
          )}
        </div>
        <div className="">
          {isComingSoon && (
            <button className="rounded-full border border-white/20 py-3 px-5">
              Coming Soon
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const Features = () => {
  return (
    <section className="py-4 bg-black">
      <div className="container mx-auto px-4 md:px-8">
        <div className="px-5 py-32">
          <p className="text-lg font-circular-web text-[#DFDFF0]">
            Into Metagame Layer
          </p>
          <p className="max-w-448px text-lg font-circular-web text-[#DFDFF0] opacity-50">
            immerse yourself in a rich and ever-expanding universe where a
            vibrent array of product convert into a interconnected overlay
            experience the transforms the way you intract on your world.
          </p>
        </div>
        <BentoTilt className="relative border border-white/20 w-full h-96 md:h-[65vh] overflow-hidden rounded-md">
          <FeatureCard
            src="../../public/videos/feature-1.mp4"
            title={<>Radi<b>n</b>t</>}
            description="A cross-platform metagame app, turning your activities across Web3 games into a rewardignadventure"
            isComingSoon={true}
            objPosition="object-cover"
          />
        </BentoTilt>
        <div className="grid grid-rows-3 grid-cols-2 gap-4 h-[135vh] md:h-[135vh] mt-5 rounded-md">
          <BentoTilt className="border border-white/20 col-span-2 row-span-1 overflow-hidden rounded-md transition-transform duration-300 ease-out md:col-span-1 md:row-span-3">
            <FeatureCard
              src="../../public/videos/feature-2.mp4"
              title={<>Zigma</>}
              description="An anime and gaming-inspired NFT collection - the IP primed for expenction"
              isComingSoon={true}
              objPosition="object-cover"
            />
          </BentoTilt>
          <BentoTilt className="border border-white/20 col-span-2 row-span-1 overflow-hidden rounded-md transition-transform duration-300 ease-out md:col-span-1 md:row-span-2 ms-25 md:ms-0">
            <FeatureCard
              src="../../public/videos/feature-3.mp4"
              title={<>Azul</>}
              description="An anime and gaming-inspired NFT collection - the IP primed for expenction"
              isComingSoon={true}
              objPosition="object-containe"
            />
          </BentoTilt>
          <BentoTilt className="border border-white/20 col-span-2 row-span-1 overflow-hidden rounded-md transition-transform duration-300 ease-out md:col-span-1 md:row-span-1 me-10 md:me-0">
            <FeatureCard
              src="../../public/videos/feature-4.mp4"
              title={<>Zigma</>}
              description="A cross world AI agent - elevation you'r gameplay to be more fun and productive"
              isComingSoon={true}
              objPosition="object-cover"
            />
          </BentoTilt>
          <BentoTilt className="h-[30vh] border border-white/20 rounded-md overflow-hidden">
            <div className="size-full">
              <FeatureCard
                src="../../public/videos/feature-5.mp4"
                objPosition="object-cover"
              />
            </div>
          </BentoTilt>
        </div>
      </div>
    </section>
  );
};

export default Features;
