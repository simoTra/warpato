"use client";

import { motion } from "framer-motion";

const values = [
  { label: "Honesty in process and material", accent: true },
  { label: "Constraint as generative force", accent: false },
  { label: "Environmental responsibility", accent: false },
  { label: "Legibility of making", accent: false },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-white">
      <div className="section-inner">
        <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-mid-gray mb-2">
          02
        </p>
        <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-accent mb-20">
          Brand Statement
        </p>

        {/* Large headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-24"
        >
          <h2 className="font-display text-[clamp(36px,5.5vw,72px)] font-light leading-[1.15] text-dark">
            Design
            <br />
            <strong className="font-bold text-accent">constrained</strong>
            <br />
            by making.
          </h2>
          <div className="w-10 h-0.75 bg-accent mt-10" />
        </motion.div>

        {/* Two-column */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-24">
          {/* Left — body text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5"
          >
            <p className="text-[15px] font-light leading-[1.9] text-[#555]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
            <p className="text-[15px] font-light leading-[1.9] text-[#555]">
              Duis aute irure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident, sunt in culpa qui officia deserunt mollit
              anim id est laborum.
            </p>
            <p className="text-[15px] font-light leading-[1.9] text-[#555]">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
              quae ab illo inventore veritatis et quasi architecto beatae vitae.
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-6">
              {["3D Print", "Furniture", "Objects"].map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-bold tracking-[0.15em] uppercase px-3 py-1.5 border-[1.5px] border-accent text-accent"
                >
                  {tag}
                </span>
              ))}
              {["Torino", "2026"].map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-bold tracking-[0.15em] uppercase px-3 py-1.5 border-[1.5px] border-black/15 text-mid-gray"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right — pull quote + core values */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="border-l border-black/8 pl-12 lg:pl-16"
          >
            <p className="text-[clamp(18px,2vw,24px)] font-light leading-normal text-dark italic mb-8">
              &ldquo;Form follows material behavior and{" "}
              <em className="not-italic text-accent">production methods</em>
              &rdquo;
            </p>
            <div className="w-full h-px bg-black/8 mb-8" />
            <span className="text-[12px] font-bold tracking-widest uppercase text-accent block mb-5">
              Core values
            </span>
            <ul className="space-y-3 list-none m-0 p-0">
              {values.map(({ label, accent }) => (
                <li
                  key={label}
                  className={`text-[14px] font-light text-[#555] pl-4 py-1 leading-[1.7] border-l-2 ${
                    accent ? "border-accent" : "border-black/10"
                  }`}
                >
                  {label}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
