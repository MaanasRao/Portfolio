import Particles from "react-tsparticles";
import { loadSlim } from "@tsparticles/slim";
import { Typewriter } from "react-simple-typewriter";
import Lottie from "lottie-react";
import animationData from "../assets/Animation - 1751961156655.json";

const Hero = () => {
  const particlesInit = async (main) => {
    await loadSlim(main);
  };

  return (
    <section className="relative w-full h-screen min-h-[700px] bg-gradient-to-b from-primary via-tertiary to-black-100 flex items-center justify-center overflow-hidden">
      {/* Particle Background */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          fullScreen: { enable: false },
          background: { color: "transparent" },
          fpsLimit: 60,
          interactivity: {
            events: {
              onHover: { enable: true, mode: "repulse" },
              resize: true,
            },
            modes: { repulse: { distance: 100, duration: 0.4 } },
          },
          particles: {
            color: { value: "#ffffff" },
            links: {
              color: "#ffffff",
              distance: 150,
              enable: true,
              opacity: 0.3,
              width: 1,
            },
            move: {
              enable: true,
              speed: 1,
              direction: "none",
              outMode: "bounce",
            },
            number: { value: 60 },
            opacity: { value: 0.3 },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 3 } },
          },
        }}
        className="absolute top-0 left-0 w-full h-full z-0"
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl 2xl:max-w-[1440px] w-full px-6 sm:px-12 2xl:px-16 flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16 2xl:gap-24">
        {/* Text Section */}
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-5xl sm:text-6xl xl:text-7xl 2xl:text-[84px] font-bold text-white mb-6 leading-tight">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
              Maanas
            </span>
          </h1>

          <p className="text-xl sm:text-2xl xl:text-3xl text-slate-200 mb-6">
            I’m passionate about{" "}
            <span className="text-cyan-400 font-semibold">
              <Typewriter
                words={[
                  "Sports Analytics",
                  "Business Analysis",
                  "Data Science",
                  "Problem Solving",
                  "Innovation & Strategy",
                ]}
                loop
                cursor
                cursorStyle="|"
                typeSpeed={80}
                deleteSpeed={50}
                delaySpeed={2000}
              />
            </span>
          </p>

          {/* Resume Button */}
          <a href="/Maanas_Resume.pdf" download>
            <button className="mt-4 px-8 py-4 text-lg bg-[#915EFF] text-white font-semibold rounded-xl hover:bg-purple-700 transition-colors duration-200">
              Download Resume
            </button>
          </a>
        </div>

        {/* Lottie Animation Section */}
        <div className="flex-1 flex justify-center lg:justify-end items-center w-full">
          <div className="w-full max-w-[520px] xl:max-w-[600px] 2xl:max-w-[680px]">
            <Lottie animationData={animationData} loop autoplay />
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator - hidden on mobile */}
      <a href="#about" className="absolute bottom-10 z-10 hidden sm:block">
        <div className="w-[35px] h-[64px] border-4 border-secondary rounded-3xl flex justify-center items-start p-2 mx-auto">
          <div className="w-3 h-3 rounded-full bg-secondary animate-bounce" />
        </div>
      </a>
    </section>
  );
};

export default Hero;
