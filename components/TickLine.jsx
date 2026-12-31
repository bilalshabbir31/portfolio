// Decorative moving line. The shape repeats every PERIOD units, so the loop has no visible seam.
const PERIOD = 1200;
const STEP = 10;

const heightAt = (x) => {
  const t = (x / PERIOD) * Math.PI * 2;
  return 60 + 20 * Math.sin(t * 2) + 13 * Math.sin(t * 5 + 1) + 9 * Math.sin(t * 11 + 2) + 5 * Math.sin(t * 23);
};

const path = Array.from({ length: (PERIOD * 2) / STEP }, (_, i) => {
  const x = i * STEP;
  return `${i === 0 ? 'M' : 'V'}${i === 0 ? `0 ${heightAt(0).toFixed(1)}` : heightAt(x).toFixed(1)} H${x + STEP}`;
}).join(' ');

const TickLine = () => (
  <div aria-hidden="true" className="tick-mask mt-12 overflow-hidden">
    <svg viewBox={`0 0 ${PERIOD * 2} 120`} className="tick-line h-16 md:h-24" preserveAspectRatio="none">
      <path d={path} fill="none" className="stroke-accent" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  </div>
);

export default TickLine;
