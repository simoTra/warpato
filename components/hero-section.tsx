"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen bg-dark flex flex-col overflow-hidden"
      id="hero"
    >
      {/* Background pattern */}
      <Image
        src="/pattern2.svg"
        alt=""
        fill
        className="object-cover opacity-[0.12] pointer-events-none select-none"
        aria-hidden
        priority
        sizes="100vw"
      />

      <div className="section-inner-hero relative z-10">
        {/* Top-right meta */}
        <div className="flex justify-end">
          <div className="text-right">
            <p className="text-[11px] tracking-[0.15em] uppercase text-white/25 leading-loose">
              Design · Furniture · Objects
            </p>
            <p className="text-[11px] tracking-[0.15em] uppercase text-white/25 leading-loose">
              Torino · 2026
            </p>
          </div>
        </div>

        {/* Center logo + tagline */}
        <div className="flex flex-col gap-10 my-auto py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="/mainLogoWhite.svg"
              alt="Warpato"
              width={680}
              height={120}
              className="max-w-[min(680px,75vw)] h-auto mx-auto md:mx-0"
              priority
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(13px,1.2vw,16px)] font-light tracking-[0.25em] uppercase text-white/45 max-w-125 leading-loose"
          >
            Design constrained by making
            <br />
            Furniture · Objects · Torino
          </motion.p>

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-4"
          >
            <a
              href="#objects"
              className="inline-flex items-center gap-3 bg-accent text-white text-[11px] font-bold tracking-[0.15em] uppercase px-6 py-3 hover:bg-white hover:text-accent transition-colors no-underline"
            >
              View objects
            </a>
            <a
              href="#about"
              className="text-[11px] font-bold tracking-[0.15em] uppercase text-white/35 hover:text-white/75 transition-colors no-underline"
            >
              About the project →
            </a>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex justify-between items-end border-t border-white/8 pt-8"
        >
          <span className="text-[11px] tracking-[0.15em] uppercase text-white/20">
            Torino — 2026
          </span>
          <span className="text-[11px] tracking-[0.15em] uppercase text-white/20">
            Design constrained by making
          </span>
        </motion.div>
      </div>

      {/* Orange bottom bar — grows from left */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{ originX: 0 }}
        className="absolute bottom-0 left-0 right-0 h-1.25 bg-accent"
      />
    </section>
  );
}
