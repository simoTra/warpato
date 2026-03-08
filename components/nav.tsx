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

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-10 py-4 transition-all duration-300 ${
        scrolled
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
    </nav>
  );
}
