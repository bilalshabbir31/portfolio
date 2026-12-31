import { toolIcons } from './toolIcons';

const ToolIcon = ({ name, className = 'h-5 w-5' }) => {
  const path = toolIcons[name];
  if (!path) return null;

  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 fill-current ${className}`} aria-hidden="true">
      <path d={path} />
    </svg>
  );
};

export default ToolIcon;
