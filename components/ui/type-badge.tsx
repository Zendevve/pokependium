import { getTypeColor } from '@/lib/utils';

interface TypeBadgeProps {
  type: string;
  className?: string;
}

export function TypeBadge({ type, className = '' }: TypeBadgeProps) {
  const bgColor = getTypeColor(type);

  return (
    <span
      className={`px-3 py-1 rounded-full text-white text-sm font-semibold uppercase tracking-wide shadow-sm ${className}`}
      style={{ backgroundColor: bgColor }}
    >
      {type}
    </span>
  );
}
