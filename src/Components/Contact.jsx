import React from "react"
import Button from "./Button"
import { BiMessageRounded } from "react-icons/bi"

const ImageClipBox = ({ src, clipClass }) => {
    return (
        <div className={clipClass}>
            <img
                src={src}
            />
        </div>
    )
}

const Contact = () => {
    return (
        <div className='min-h-50 md:min-h-96 my-20 w-screen px-10'>
            <div className='relative rounded-lg py-10 bg-black text-blue-50 sm:overflow-hidden sm:h-auto'>
                <div className='absolute -left-20 hidden top-0 h-full w-74 overflow-hidden sm:block lg:left-20'>
                    <ImageClipBox
                        clipClass="[clip-path:polygon(25%_0%,74%_0,69%_64%,34%_73%)]"
                        src="../../public/img/contact-1.webp"
                    />
                    <ImageClipBox
                        clipClass="[clip-path:polygon(29%_15%,85%_30%,50%_100%,10%_64%)] lg:translate-y-40 translate-y-60"
                        src="../../public/img/contact-2.webp"
                    />
                </div>
                <div className='absolute -top-20 left-20 w-60 sm:top-1/2 md:left-auto md:right-0 lg:top-20 lg:w-80'>
                    <ImageClipBox
                        clipClass="absolute md:scale-125"
                        src="../../public/img/swordman-partial.webp"
                    />
                    <ImageClipBox
                        clipClass="[clip-path:polygon(16%_0,89%_15%,75%_100%,0_97%)] md:scale-125"
                        src="../../public/img/swordman.webp"
                    />
                </div>
                <div className="relative z-10 text-center flex-col md:max-w-[1000px] max-w-auto">
                    <p className="text-[10px] font-[general] uppercase">Zentry</p>
                    <p className="md:text-[5rem] ">Let's build a new era of gaming together</p>
                </div>
                <div className="w-full flex justify-center items-center my-2">
                    <Button 
                    id="contactUS"
                    title={<span className="flex justify-center gap-2 ">
                        Contact Us
                        <BiMessageRounded className="size-4" />
                        </span>}
                    containerClass="flex gap-1 bg-blue-50 md:flex items-center justify-center gap-1"
                    />
                </div>
            </div>
        </div>
    )
}

export default Contact