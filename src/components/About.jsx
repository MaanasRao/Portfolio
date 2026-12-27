import React from "react";
import Tilt from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

// Subtle, crisp glow mapping so outlines stay legible
const glowClassMap = {
  cyan: "drop-shadow-[0_0_5px_rgba(0,255,255,0.45)] group-hover:drop-shadow-[0_0_10px_rgba(0,255,255,0.8)]",
  magenta:
    "drop-shadow-[0_0_5px_rgba(255,0,255,0.45)] group-hover:drop-shadow-[0_0_10px_rgba(255,0,255,0.8)]",
  violet:
    "drop-shadow-[0_0_5px_rgba(191,0,255,0.45)] group-hover:drop-shadow-[0_0_10px_rgba(191,0,255,0.8)]",
  yellow:
    "drop-shadow-[0_0_5px_rgba(255,255,0,0.45)] group-hover:drop-shadow-[0_0_10px_rgba(255,255,0,0.8)]",
};

const ServiceCard = ({ index, title, icon, glow = "cyan" }) => {
  const glowClass = glowClassMap[glow] || glowClassMap.cyan;

  return (
    <Tilt
      options={{ max: 25, scale: 1.02, speed: 400 }}
      className="w-full"
    >
      <motion.div
        variants={fadeIn("right", "spring", index * 0.2, 0.75)}
        className="group w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
      >
        <div className="bg-tertiary rounded-[20px] py-8 px-6 min-h-[260px] flex flex-col items-center justify-center gap-6">
          <div className="w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center shrink-0">
            <img
              src={icon}
              alt={title}
              className={`w-full h-full object-contain transition-all duration-300 ${glowClass}`}
            />
          </div>

          <h3 className="text-white text-[20px] font-bold text-center min-h-[52px] flex items-center leading-snug">
            {title}
          </h3>
        </div>
      </motion.div>
    </Tilt>
  );
};

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 text-secondary text-[17px] max-w-4xl leading-[30px]"
      >
        McMaster CS &amp; Business minor student (May 2027) focused on data
        analytics, SQL, BI dashboards, and reproducible pipelines. Experienced
        turning messy operational and public datasets into automated reporting
        and decision-ready visuals across healthcare, AI products, and analytics
        projects.
      </motion.p>

      <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
