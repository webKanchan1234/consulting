import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";


export default function Hero() {
  const slides = [
    {
      title: "We help businesses innovate and grow.",
      subtitle:
        "Web, mobile, and cloud solutions engineered for speed, security, and scale.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRz6M6wN2kAO5fUhnciw9yE4ylJEmeJUt0cPg&s",
      ctaPrimary: { label: "Get a Quote", href: "#contact" },
      ctaSecondary: { label: "Our Services", href: "#services" },
    },
    {
      title: "Transform your digital presence.",
      subtitle:
        "Beautiful frontends, resilient backends, and seamless user experiences.",
      image:
        "https://www.subex.com/wp-content/uploads/2020/04/Banner.svg",
      ctaPrimary: { label: "Start a Project", href: "#contact" },
      ctaSecondary: { label: "Case Studies", href: "#work" },
    },
    {
      title: "Your success is our commitment.",
      subtitle:
        "Strategy, design, and engineering—delivered by a team you can trust.",
      image:
        "https://www.peoplepractice.net/demowp/wp-content/uploads/2023/04/consulting.jpg",
      ctaPrimary: { label: "Talk to Experts", href: "#contact" },
      ctaSecondary: { label: "See Capabilities", href: "#services" },
    },
  ];

  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const intervalRef = useRef(null | null);

  useEffect(() => {
    if (hover) return;
    if (prefersReducedMotion) return;

    intervalRef.current && window.clearInterval(intervalRef.current);
    intervalRef.current = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => {
      intervalRef.current && window.clearInterval(intervalRef.current);
    };

  }, [hover, prefersReducedMotion, slides.length]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") setIndex((p) => (p + 1) % slides.length);
      if (e.key === "ArrowLeft") setIndex((p) => (p - 1 + slides.length) % slides.length);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);

  }, [slides.length]);

  const current = slides[index];

  const textVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.3 } },
  };

  const imageVariants = {
    initial: { opacity: 0, scale: 0.98, y: 10 },
    animate: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.7 } },
    exit: { opacity: 0, scale: 0.98, y: -10, transition: { duration: 0.35 } },
  };

  const goNext = () => setIndex((p) => (p + 1) % slides.length);
  const goPrev = () => setIndex((p) => (p - 1 + slides.length) % slides.length);

  return (
    <section
      className="relative h-[80vh] flex items-center overflow-hidden bg-linear-to-br from-[#0A1A2F] via-[#0E2240] to-[#111827]"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* Background accents */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-indigo-500/20 blur-3xl" />

      {/* Content container */}
      <div className="relative container mx-auto px-6 md:px-20 text-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Text side */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div key={`text-${index}`} variants={textVariants} initial="initial" animate="animate" exit="exit">
                <h1 className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-sm">
                  {current.title}
                </h1>
                <p className="mt-4 text-lg md:text-2xl opacity-90 max-w-2xl">
                  {current.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={current.ctaPrimary.href}
                    className="relative inline-flex items-center justify-center px-8 py-3 rounded-2xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 shadow-lg shadow-blue-700/30 ring-1 ring-white/10 transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-blue-400/60"
                  >
                    {/* Glow ring using pseudo effect via before element */}
                    <span className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500 to-blue-500 opacity-0 blur-md transition-opacity duration-300 -z-10 group-hover:opacity-60" />
                    {current.ctaPrimary.label}
                  </a>

                  <a
                    href={current.ctaSecondary.href}
                    className="inline-flex items-center justify-center px-8 py-3 rounded-2xl font-semibold border border-white/30 text-white/90 hover:text-white hover:bg-white/10 backdrop-blur-md transition shadow-md"
                  >
                    {current.ctaSecondary.label}
                  </a>
                </div>

                {/* Floating stats */}
                <div className="mt-10 flex gap-6 text-sm">
                  <div className="bg-white/10 backdrop-blur-md px-5 py-4 rounded-xl border border-white/15">
                    <p className="text-3xl font-bold">10+</p>
                    <p className="uppercase tracking-wider">Years Experience</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md px-5 py-4 rounded-xl border border-white/15">
                    <p className="text-3xl font-bold">200+</p>
                    <p className="uppercase tracking-wider">Projects</p>
                  </div>
                  <div className="hidden md:block bg-white/10 backdrop-blur-md px-5 py-4 rounded-xl border border-white/15">
                    <p className="text-3xl font-bold">95%</p>
                    <p className="uppercase tracking-wider">Satisfaction</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Image side */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.img
                key={`img-${index}`}
                src={current.image}
                alt="Consulting"
                className="w-[420px] md:w-[460px] rounded-xl drop-shadow-2xl mx-auto"
                variants={imageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                loading="eager"
                decoding="async"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Arrows */}
      <button
        aria-label="Previous slide"
        onClick={goPrev}
        className="absolute left-5 top-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 backdrop-blur-md text-white shadow-lg"
      >
        <span className="text-xl">&#10094;</span>
      </button>
      <button
        aria-label="Next slide"
        onClick={goNext}
        className="absolute right-5 top-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 backdrop-blur-md text-white shadow-lg"
      >
        <span className="text-xl">&#10095;</span>
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-white" : "w-2.5 bg-white/40 hover:bg-white/70"
              }`}
          />
        ))}
      </div>
    </section>
  );
}