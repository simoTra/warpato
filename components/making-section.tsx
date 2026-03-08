"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const steps = [
  {
    n: "01",
    title: "Constraint",
    desc: "Every object begins with the question: what shape does this process want to make? The build volume, layer height, and nozzle diameter are the brief.",
  },
  {
    n: "02",
    title: "Material",
    desc: "PLA, PETG, recycled post-industrial filament. The material informs the form — wall thickness, infill geometry, surface finish.",
  },
  {
    n: "03",
    title: "Print",
    desc: "Layer by layer. 0.2-0.4mm. The warp is intentional. Layer lines are not defects — they are the signature of the method.",
  },
  {
    n: "04",
    title: "Object",
    desc: "The result is furniture and objects honest about how they came to be — not in spite of their constraints, but because of them.",
  },
];

export default function MakingSection() {
  return (
    <section
      id="making"
      className="relative bg-dark overflow-hidden"
    >
      {/* Background pattern */}
      <Image
        src="/pattern3.svg"
        alt=""
        fill
        className="object-cover opacity-[0.09] pointer-events-none select-none"
        aria-hidden
        sizes="100vw"
      />

      <div className="section-inner relative z-10">
        <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-mid-gray mb-2">
          04
        </p>
        <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-accent mb-20">
          Making
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-28 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="font-display text-[clamp(36px,4.5vw,66px)] font-bold tracking-[0.07em] uppercase text-white leading-[1.05]">
              The making
              <br />
              <span className="text-accent">is</span> the
              <br />
              style.
            </h2>
            <div className="w-10 h-0.75 bg-accent mt-10 mb-8" />
            <p className="text-[15px] font-light leading-[1.9] text-white/45 max-w-100">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo.
            </p>
          </motion.div>

          {/* Right — process steps */}
          <div className="flex flex-col">
            {steps.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex gap-6 py-7 border-b border-white/[0.07] last:border-0"
              >
                <span className="text-[11px] font-bold tracking-[0.15em] text-accent pt-0.5 shrink-0 tabular-nums">
                  {step.n}
                </span>
                <div>
                  <p className="text-[12px] font-bold tracking-[0.15em] uppercase text-white mb-2">
                    {step.title}
                  </p>
                  <p className="text-[13px] font-light leading-[1.8] text-white/40">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
