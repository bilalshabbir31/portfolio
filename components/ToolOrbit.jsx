import ToolIcon from './ToolIcon';

const RINGS = [
  { radius: '22cqw', className: 'orbit-inner', tools: ['Node.js', 'React.js', 'Golang', 'Ruby on Rails'] },
  { radius: '43cqw', className: 'orbit-outer', tools: ['TypeScript', 'PostgreSQL', 'MongoDB', 'AWS', 'Docker', 'Claude API'] },
];

const ToolOrbit = () => (
  <div className="orbit relative mx-auto aspect-square w-full max-w-[400px]">
    <div aria-hidden="true" className="absolute inset-[7%] rounded-full border border-line" />
    <div aria-hidden="true" className="absolute inset-[28%] rounded-full border border-line" />
    <ul aria-label="Main tools">
      {RINGS.flatMap(({ radius, className, tools }) =>
        tools.map((tool, i) => (
          <li
            key={tool}
            title={tool}
            className={`orbit-item ${className} flex items-center justify-center rounded-full border border-line bg-panel text-ink transition-colors hover:border-accent hover:text-accent`}
            style={{ '--angle': `${(360 / tools.length) * i}deg`, '--radius': radius }}
          >
            <ToolIcon name={tool} className="h-1/2 w-1/2" />
            <span className="sr-only">{tool}</span>
          </li>
        )),
      )}
    </ul>
  </div>
);

export default ToolOrbit;
