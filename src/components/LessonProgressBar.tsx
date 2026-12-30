import React from 'react';
import { CheckCircle2, Star } from 'lucide-react';

export function LessonProgressBar({
  label,
  done,
  total,
  accentClass = 'from-sky-400 to-emerald-400',
  bgClass = 'bg-sky-50 border-sky-200',
  textClass = 'text-sky-900',
}: {
  label: string;
  done: number;
  total: number;
  accentClass?: string;
  bgClass?: string;
  textClass?: string;
}) {
  const safeDone = Math.min(total, done);
  const percent = total > 0 ? Math.round((safeDone / total) * 100) : 0;
  const finished = safeDone >= total && total > 0;

  return (
    <div
      className={`rounded-2xl border-2 px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-3 ${bgClass}`}
    >
      <div className="flex items-center gap-2 shrink-0">
        {finished ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
        ) : (
          <Star className="w-5 h-5 text-amber-400 fill-amber-400 shrink-0" />
        )}
        <span className={`font-display font-bold text-sm sm:text-base ${textClass}`}>
          {label}
        </span>
      </div>

      <div className="flex-1 flex items-center gap-3 min-w-[160px]">
        <div className="flex-1 h-3.5 rounded-full bg-white/90 overflow-hidden shadow-inner">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${accentClass} transition-all duration-500`}
            style={{ width: `${percent}%` }}
          />
        </div>
        <span className={`font-display font-extrabold text-sm sm:text-base tabular-nums whitespace-nowrap ${textClass}`}>
          {safeDone}/{total} ({percent}%)
        </span>
      </div>
    </div>
  );
}
