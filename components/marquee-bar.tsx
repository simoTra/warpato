const TEXT =
  "WARPATO · DESIGN CONSTRAINED BY MAKING · 3D PRINT · FURNITURE · OBJECTS · TORINO · 2026 · ";

export default function MarqueeBar() {
  const repeated = Array(6).fill(TEXT).join("");

  return (
    <div
      className="bg-accent overflow-hidden py-2.75 select-none"
      aria-hidden
    >
      <div className="marquee-track flex whitespace-nowrap">
        {[0, 1].map((i) => (
          <span
            key={i}
            className="text-[11px] font-bold tracking-[0.2em] uppercase text-white shrink-0"
          >
            {repeated}
          </span>
        ))}
      </div>
    </div>
  );
}
