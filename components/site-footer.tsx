import Image from "next/image";

const links = [
  { label: "Objects", href: "#objects" },
  { label: "Making", href: "#making" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function SiteFooter() {
  return (
    <footer className="bg-dark border-t-4 border-accent">
      <div className="section-inner" style={{ paddingBlock: '48px', display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px' }}>
        <Image
          src="/mainLogoWhite.svg"
          alt="Warpato"
          width={100}
          height={20}
          className="opacity-60"
        />

        <ul className="hidden md:flex gap-8 list-none m-0 p-0">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="text-[11px] font-bold tracking-[0.15em] uppercase text-white/25 hover:text-white/60 transition-colors no-underline"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-1 text-right">
          <span className="text-[11px] tracking-[0.15em] uppercase text-white/20">
            Torino · Warpato · 2026
          </span>
        </div>
      </div>
    </footer>
  );
}
