"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { GiSparkles } from "react-icons/gi";
import { TypeAnimation } from "react-type-animation";
import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  const SEQUENCES = [
    { text: "We Build Brands That Convert.", color: "text-yellow-400" },
    { text: "We Design Experiences That Stick.", color: "text-blue-500" },
    { text: "We Drive Growth That Scales.", color: "text-emerald-400" },
    { text: "We Craft Strategies That Win.", color: "text-white/80 backdrop-blur-sm bg-white/10 px-4 py-1 rounded-xl" },
  ];

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const snowflakes: Array<{
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      opacity: number;
    }> = [];

    for (let i = 0; i < 150; i++) {
      snowflakes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speedY: Math.random() * 1.2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.6,
        opacity: Math.random() * 0.6 + 0.2,
      });
    }

    let animId: number;

    function animate() {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      snowflakes.forEach((flake) => {
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${flake.opacity})`;
        ctx.fill();

        flake.y += flake.speedY;
        flake.x += flake.speedX;

        if (flake.y > canvas.height) {
          flake.y = -flake.size;
          flake.x = Math.random() * canvas.width;
        }
        if (flake.x < 0) flake.x = canvas.width;
        if (flake.x > canvas.width) flake.x = 0;
      });

      animId = requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const isDark = mounted && resolvedTheme === "dark";
  const VIDEO_SRC = "/hero.mp4";
  const IMAGE_SRC = "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1920&q=80";


  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {mounted && (
        <>
          <video
            key={isDark ? "dark-video" : "light-hidden"}
            autoPlay
            loop
            muted
            playsInline
            poster={IMAGE_SRC}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700
              ${isDark ? "opacity-100" : "opacity-0 pointer-events-none"}`}
          >
            <source src={VIDEO_SRC} type="video/mp4" />
          </video>

          <div
            className={`absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-700
              ${isDark ? "opacity-0 pointer-events-none" : "opacity-100"}`}
            style={{ backgroundImage: `url('${IMAGE_SRC}')` }}
          />
        </>
      )}

      <div className="absolute inset-0 bg-blue-950 dark:bg-gray-950 -z-10" />
      <div className="absolute inset-0 bg-black/30" />

      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-10" />

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">

        <div data-aos="fade-down"  className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full mb-8">
          <GiSparkles className="h-5 w-5 text-yellow-400 animate-pulse" />
          <span className="text-white font-bold">Welcome to Veltris</span>
        </div>

        <h1 data-aos="fade-up" 
          data-aos-delay = "200"
        className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6
          whitespace-nowrap transition-colors duration-700 ${SEQUENCES[currentIndex].color}`}>
          <TypeAnimation
            sequence={[
              "We Build Brands That Convert.",
              () => setCurrentIndex(0),
              2000,
              "We Design Experiences That Stick.",
              () => setCurrentIndex(1),
              2000,
              "We Drive Growth That Scales.",
              () => setCurrentIndex(2),
              2000,
              "We Craft Strategies That Win.",
              () => setCurrentIndex(3),
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </h1>

        <p 
          data-aos="fade-up" 
          data-aos-delay = "400"
        className="text-violet-400 text-lg sm:text-xl max-w-2xl text-center leading-relaxed
          bg-black/20 backdrop-blur-sm px-6 py-3 rounded-2xl font-medium mb-8">
          Veltris is a full-service digital agency helping brands unlock their potential through
          creative design, data-driven marketing, and cutting-edge technology.
        </p>

        <div 
         data-aos="fade-up" 
          data-aos-delay = "600"
        className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href={"#"} className="group inline-flex items-center justify-center space-x-2
            bg-violet-600 text-white px-8 py-4 rounded-full font-semibold
            hover:bg-violet-500 transition-all duration-300 transform
            hover:scale-105 shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50">
            <span>Get Started</span>
            <BsArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href={"#"} className="group inline-flex items-center justify-center space-x-2
             border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold
              hover:border-violet-400 hover:text-violet-400 transition-all duration-300
            hover:scale-105 backdrop-blur-sm">
           <span>Contact Us</span>
         <BsArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>

      <div className="absolute bottom-10 left-1/2 transform translate-x-1/2 animate-bounce">
       <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-blue-300 rounded-full"></div>
       </div>
      </div>
    </div>
  );
};

export default Hero;