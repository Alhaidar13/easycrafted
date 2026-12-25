// Bintang statis deterministik (aman untuk SSR) + beberapa bintang jatuh.
function lcg(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}
const rand = lcg(20261225);
const stars = Array.from({ length: 70 }, () => ({
  x: +(rand() * 100).toFixed(2),
  y: +(rand() * 70).toFixed(2),
  size: +(0.8 + rand() * 1.6).toFixed(2),
  tw: +(3 + rand() * 4).toFixed(2),
  td: +(rand() * 5).toFixed(2),
}));
const shooters = [
  { x: 18, y: 28, angle: 62, dx: "140px", dy: "260px", dur: "11s", delay: "2s" },
  { x: 86, y: 30, angle: -48, dx: "-200px", dy: "190px", dur: "14s", delay: "6s" },
];

export function Starfield() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((s, i) => (
        <span
          key={i}
          className="star-twinkle absolute rounded-full bg-white"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            ["--tw" as string]: `${s.tw}s`,
            ["--td" as string]: `${s.td}s`,
          }}
        />
      ))}
      {shooters.map((s, i) => (
        <span
          key={i}
          className="star-shoot absolute h-px w-24 bg-linear-to-r from-transparent via-white/60 to-transparent opacity-0"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            ["--angle" as string]: `${s.angle}deg`,
            ["--dx" as string]: s.dx,
            ["--dy" as string]: s.dy,
            ["--dur" as string]: s.dur,
            ["--delay" as string]: s.delay,
          }}
        />
      ))}
    </div>
  );
}
