import React, { useMemo } from 'react';

const CONFETTI_COLORS = [
  '#F472B6',
  '#FACC15',
  '#38BDF8',
  '#4ADE80',
  '#A78BFA',
  '#FB923C',
  '#F43F5E',
];

export function ConfettiBurst({ active }: { active: boolean }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        id: i,
        left: `${(i * 2.9 + Math.random() * 4) % 98}%`,
        delay: `${(i % 10) * 0.06}s`,
        duration: `${1.6 + (i % 5) * 0.22}s`,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        size: 10 + (i % 4) * 4,
        round: i % 3 === 0,
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [active],
  );

  if (!active) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <span
          key={p.id}
          className="absolute top-0 animate-confetti-fall"
          style={{
            left: p.left,
            width: p.size,
            height: p.round ? p.size : p.size * 0.55,
            backgroundColor: p.color,
            borderRadius: p.round ? '9999px' : '4px',
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}
