"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative bg-accent overflow-hidden"
    >
      {/* Background pattern */}
      <Image
        src="/pattern1.svg"
        alt=""
        fill
        className="object-cover opacity-[0.12] pointer-events-none select-none"
        aria-hidden
        sizes="100vw"
      />

      <div className="section-inner relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-170"
        >
          <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-white/60 mb-16">
            Contact
          </p>

          <h2 className="font-display text-[clamp(40px,5.5vw,80px)] font-bold tracking-[0.06em] uppercase text-white leading-[1.02] mb-8">
            Still
            <br />
            finding
            <br />
            its form.
          </h2>

          <p className="text-[15px] font-light text-white/75 leading-[1.9] mb-12 max-w-105">
            Follow the process. Lorem ipsum dolor sit amet, consectetur
            adipiscing elit, sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua.
          </p>

          <div className="flex gap-4 flex-wrap">
            <a
              href="mailto:hello@warpato.com"
              className="inline-flex items-center bg-white text-accent text-[11px] font-bold tracking-[0.15em] uppercase px-7 py-3.5 hover:bg-dark hover:text-white transition-colors no-underline"
            >
              hello@warpato.com
            </a>
            <a
              href="#"
              className="inline-flex items-center border-2 border-white/50 text-white text-[11px] font-bold tracking-[0.15em] uppercase px-7 py-3.5 hover:border-white hover:bg-white/10 transition-colors no-underline"
            >
              Instagram
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
