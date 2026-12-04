/** Deterministic halftone artwork, seeded by index. Used where no official image exists. */
const BG = ['#FFD60A', '#E11D48', '#F3EEE2', '#17171A'];
const FG = ['#0A0A0B', '#FFD60A', '#E11D48', '#FFD60A'];
const AC = ['#E11D48', '#0A0A0B', '#0A0A0B', '#E11D48'];

export default function GenerativeArt({ seed }) {
  const r = (n) => {
    const x = Math.sin(seed * 97.1 + n * 13.7) * 10000;
    return x - Math.floor(x);
  };
  const q = seed % 4;
  const cx = 60 + r(2) * 80;
  const cy = 60 + r(3) * 80;
  const dots = [];
  for (let y = -20; y < 230; y += 14) {
    for (let x = -20; x < 230; x += 14) {
      const size = 5.4 - Math.hypot(x - cx, y - cy) / 20;
      if (size > 0.4) dots.push(<circle key={`${x}-${y}`} cx={x} cy={y} r={size.toFixed(1)} />);
    }
  }
  return (
    <svg viewBox="0 0 200 200" role="img" aria-hidden="true">
      <rect width="200" height="200" fill={BG[q]} />
      <g transform={`rotate(${Math.floor(r(1) * 60)} 100 100)`} fill={FG[q]}>{dots}</g>
      <circle cx={60 + r(4) * 80} cy={60 + r(5) * 80} r={Math.floor(28 + r(6) * 30)} fill="none" stroke={AC[q]} strokeWidth={Math.floor(8 + r(7) * 10)} />
      <g fill={AC[q]} opacity=".92">
        {[0, 1, 2].map((k) => (
          <rect key={k} x={Math.floor(r(8 + k) * 170)} y="-30" width={Math.floor(5 + r(11 + k) * 9)} height="270" transform={`rotate(${Math.floor(18 + r(14) * 30)} 100 100)`} />
        ))}
      </g>
    </svg>
  );
}
