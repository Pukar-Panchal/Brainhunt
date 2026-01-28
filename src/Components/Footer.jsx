import React from 'react'
import { FaDiscord, FaGithub, FaInstagram } from 'react-icons/fa'

const links = [
    {href: "http://discord.com", icon: <FaDiscord />},
    {href: "http://github.com", icon: <FaGithub />},
    {href: "http://instagram.com", icon: <FaInstagram />},
]

const Footer = () => {
  return (
    <div className='w-screen bg-violet-300 py-3 text-black'>
        <div className='container mx-auto flex justify-center flex-col items-center gap-4 px-4 md:flex-row'>
            <p className='text-center text-sm md:text-left'>
                &copy;Nova 2026. All right reserved
            </p>
            <div className='flex justify-center gap-4 md:justify-start'>
                {links.map((link, index) => (
                    <a key={index} href={link.href}>
                        {link.icon}
                    </a>
                ))}
            </div>
        </div>
    </div>
  )
}

export default Footer