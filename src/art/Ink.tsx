import type { SVGProps } from 'react';

const FILLS = {
  none: 'none',
  paper: 'var(--card)',
  ground: 'var(--paper)',
  ink: 'var(--ink)',
  sun: 'var(--sun)',
  ember: 'var(--ember)',
};

interface InkProps extends Omit<SVGProps<SVGPathElement>, 'fill'> {
  d: string;
  /** Line weight. */
  w?: number;
  /** `paper` is the lighter object colour, `ground` matches the page behind. */
  fill?: keyof typeof FILLS;
  /** Paper-coloured line, for drawing on top of solid ink. */
  reverse?: boolean;
}

/** One hand-drawn stroke. The boil engine finds these by class name. */
export function Ink({ d, w = 4.5, fill = 'none', reverse, className = '', ...rest }: InkProps) {
  const stroke = reverse ? 'var(--paper)' : 'var(--ink)';
  return (
    <path
      d={d}
      className={`ink ${className}`}
      fill={FILLS[fill]}
      stroke={stroke}
      strokeWidth={w}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    />
  );
}
