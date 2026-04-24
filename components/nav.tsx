"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const links = [
  { label: "Objects", href: "#objects" },
  { label: "Making", href: "#making" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-10 py-4 transition-all duration-300 ${
          scrolled || open
            ? "bg-dark/95 backdrop-blur-lg border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <Image
          src="/mainLogoWhite.svg"
          alt="Warpato"
          width={108}
          height={22}
          priority
        />

        {/* Desktop links */}
        <ul className="hidden md:flex gap-8 list-none m-0 p-0">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="text-[11px] font-bold tracking-[0.15em] uppercase text-white/35 hover:text-white/75 transition-colors no-underline"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger button */}
        <button
          className="md:hidden flex flex-col justify-center gap-[5px] w-8 h-8 bg-transparent border-0 cursor-pointer p-0"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-[2px] w-full bg-white/70 transition-all duration-300 origin-center ${open ? "rotate-45 translate-y-[7px]" : ""}`}
          />
          <span
            className={`block h-[2px] w-full bg-white/70 transition-all duration-300 ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-[2px] w-full bg-white/70 transition-all duration-300 origin-center ${open ? "-rotate-45 -translate-y-[7px]" : ""}`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-x-0 top-[57px] z-40 md:hidden bg-dark/95 backdrop-blur-lg border-b border-white/5 transition-all duration-300 overflow-hidden ${
          open ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col list-none m-0 p-0 px-10 py-6 gap-5">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                onClick={() => setOpen(false)}
                className="text-[11px] font-bold tracking-[0.15em] uppercase text-white/60 hover:text-white transition-colors no-underline"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
