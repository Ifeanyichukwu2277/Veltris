"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { GiSparkles } from "react-icons/gi";
import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";

function subscribe() {
  return () => {};
}

function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}

const SEQUENCES = [
  { text: "We Build Brands That Convert.", color: "text-yellow-400" },
  { text: "We Design Experiences That Stick.", color: "text-blue-500" },
  { text: "We Drive Growth That Scales.", color: "text-emerald-400" },
  { text: "We Craft Strategies That Win.", color: "text-white bg-violet-600/80 backdrop-blur-sm px-4 py-1 rounded-xl" },
];

const HOLD_TIME = 2500;
const FADE_DURATION = 600;

function useRotatingPhrase() {
  const [index, setIndex] = useState(0);
  const [fadeIn, setFadeIn] = useState(true);

  useEffect(() => {
    const fadeOutTimer = setTimeout(() => {
      setFadeIn(false);
    }, HOLD_TIME);

    return () => clearTimeout(fadeOutTimer);
  }, [index]);

  useEffect(() => {
    if (fadeIn) return;
    const switchTimer = setTimeout(() => {
      setIndex((prev) => (prev + 1) % SEQUENCES.length);
      setFadeIn(true);
    }, FADE_DURATION);
    return () => clearTimeout(switchTimer);
  }, [fadeIn]);

  return { index, fadeIn };
}

const Hero = () => {
  const mounted = useMounted();
  const { index, fadeIn } = useRotatingPhrase();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();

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

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Image renders immediately on first paint — no flash of background color */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={{ backgroundImage: `url('/Images/Gathering-photo.avif')` }}
      />

      {/* Video stays mounted permanently once ready — only opacity toggles, so no reload lag when switching themes */}
      {mounted && (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/Images/Gathering-photo.avif"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700
            ${isDark ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        >
          <source src="/Images/hero.mp4" type="video/mp4" />
        </video>
      )}

      <div className="absolute inset-0 bg-blue-950 dark:bg-gray-950 -z-10" />
      <div className="absolute inset-0 bg-black/30" />

      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-10" />

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">

        <div data-aos="fade-down" className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full mb-8">
          <GiSparkles className="h-5 w-5 text-yellow-400 animate-pulse" />
          <span className="text-white font-bold">Welcome to Veltris</span>
        </div>

        <h1 data-aos="fade-up"
          data-aos-delay="200"
        className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6
          min-h-[1.5em] flex items-center justify-center
          transition-all ease-in-out ${SEQUENCES[index].color}`}
        style={{
          transitionDuration: `${FADE_DURATION}ms`,
          opacity: fadeIn ? 1 : 0,
          transform: fadeIn ? "translateY(0)" : "translateY(-8px)",
        }}>
          {SEQUENCES[index].text}
        </h1>

        <p
          data-aos="fade-up"
          data-aos-delay="400"
        className="text-violet-400 text-lg sm:text-xl max-w-2xl text-center leading-relaxed
          bg-black/20 backdrop-blur-sm px-6 py-3 rounded-2xl font-medium mb-8">
          Veltris is a full-service digital agency helping brands unlock their potential through
          creative design, data-driven marketing, and cutting-edge technology.
        </p>

        <div
         data-aos="fade-up"
          data-aos-delay="600"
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