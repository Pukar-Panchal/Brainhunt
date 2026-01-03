import React from "react";

const Button = ({ id, title, leftIcon, containerClass }) => {
    console.log({title})
  return (
    <button
      id={id}
      className= {`group relative z-10 w-fit cursor-pointer overflow-hidden rounded-full px-7 py-3 text-black bg-[#5724FF] ${containerClass}`}> 
      {leftIcon}
      <span className="relative inline-flex font-[general] text-xs uppercase overflow-hidden"><div>{title}</div></span>
    </button>
  );
};

export default Button;
