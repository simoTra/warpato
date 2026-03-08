"use client";

import { motion } from "framer-motion";

const objects = [
  {
    id: "01",
    name: "Side Table",
    material: "PLA, recycled post-industrial filament",
    spec: "0.4mm nozzle · 0.2mm layers",
    year: "2026",
  },
  {
    id: "02",
    name: "Wall Shelf",
    material: "PLA+, natural composite",
    spec: "0.6mm nozzle · 0.3mm layers",
    year: "2026",
  },
  {
    id: "03",
    name: "Floor Lamp",
    material: "PLA, post-consumer recycled",
    spec: "0.4mm nozzle · 0.2mm layers",
    year: "2026",
  },
  {
    id: "04",
    name: "Stool",
    material: "PETG, structural grade",
    spec: "0.8mm nozzle · infill 15% gyroid",
    year: "2026",
  },
  {
    id: "05",
    name: "Bowl",
    material: "PLA, marble composite blend",
    spec: "0.4mm nozzle · 0.15mm layers",
    year: "2026",
  },
  {
    id: "06",
    name: "Chair",
    material: "PLA, high-density structural",
    spec: "0.8mm nozzle · reinforced walls",
    year: "2026",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const item = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

export default function ObjectsSection() {
  return (
    <section id="objects" className="bg-light">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20"
        >
          <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-mid-gray mb-2">
            03
          </p>
          <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-accent mb-12">
            Objects
          </p>
          <h2 className="font-display text-[clamp(40px,5.5vw,80px)] font-bold tracking-[0.08em] uppercase text-dark leading-none">
            First
            <br />
            Objects.
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0.75"
        >
          {objects.map((obj) => (
            <motion.div key={obj.id} variants={item}>
              <ObjectCard obj={obj} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ObjectCard({ obj }: { obj: (typeof objects)[0] }) {
  return (
    <div className="group cursor-pointer">
      <div className="bg-dark aspect-3/4 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,68,0,0.8) 10px, rgba(255,68,0,0.8) 11px)",
          }}
        />
        <div className="absolute bottom-5 left-5">
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/20">
            Object {obj.id}
          </span>
        </div>
        <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/6 transition-all duration-500" />
      </div>

      <div className="bg-white pt-5 pb-6 px-6 border-t-[2.5px] border-accent">
        <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-accent mb-3">
          Object {obj.id} · {obj.year}
        </p>
        <h3 className="font-display text-[17px] font-medium tracking-widest uppercase text-dark mb-2">
          {obj.name}
        </h3>
        <p className="text-[12px] font-light text-mid-gray leading-relaxed mb-1">
          {obj.material}
        </p>
        <p className="text-[11px] font-light text-mid-gray/60 leading-relaxed">
          {obj.spec}
        </p>
      </div>
    </div>
  );
}
