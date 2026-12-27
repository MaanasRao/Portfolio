import React from "react";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";

const Tech = () => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-10 place-items-center max-w-4xl mx-auto">
      {technologies.map((technology) => (
        <div
          key={technology.name}
          className="relative group w-28 h-28 p-2 bg-transparent hover:scale-110 transition-transform duration-300 flex items-center justify-center"
        >
          <img
            src={technology.icon}
            alt={technology.name}
            className="w-full h-full object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.45)]"
          />

          {/* Tooltip */}
          <span
            className="absolute bottom-[-28px] left-1/2 -translate-x-1/2 
              bg-black/90 text-white text-xs px-2 py-1 rounded 
              border border-cyan-400/50 whitespace-nowrap
              opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          >
            {technology.name}
          </span>
        </div>
      ))}
    </div>
  );
};

export default SectionWrapper(Tech, "");
