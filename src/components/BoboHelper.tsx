import React from 'react';
import { Volume2 } from 'lucide-react';
import { useAppTheme } from './ThemeContext';
import { ThemeAvatar } from './ThemeArt';

export function BoboHelper({
  message,
  mood = 'happy',
  onSpeak,
  compact = false,
}: {
  message: string;
  mood?: 'happy' | 'cheer' | 'encourage';
  onSpeak?: () => void;
  compact?: boolean;
}) {
  const theme = useAppTheme();
  const moodBg =
    mood === 'cheer'
      ? 'bg-[#FEF9C3] border-[#FDE047]'
      : mood === 'encourage'
        ? 'bg-[#FCE7F3] border-[#FBCFE8]'
        : 'bg-white border-[#E0F2FE]';

  return (
    <div className={`flex items-center gap-3 sm:gap-4 ${compact ? 'max-w-xl' : 'max-w-2xl'}`}>
      <div
        className={`relative shrink-0 overflow-hidden rounded-full border-4 border-white shadow-md bg-white ${
          compact ? 'w-14 h-14 sm:w-16 sm:h-16' : 'w-20 h-20 sm:w-24 sm:h-24'
        } ${mood === 'cheer' ? 'animate-wiggle-happy' : 'animate-float-gentle'}`}
      >
        <ThemeAvatar theme={theme} className="w-full h-full object-cover" />
      </div>
      <div
        className={`relative flex-1 flex items-center gap-3 rounded-3xl border-2 px-4 sm:px-5 py-3 shadow-sm ${moodBg}`}
      >
        <p className={`font-display font-bold text-slate-700 leading-snug ${compact ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'}`}>
          {message}
        </p>
        {onSpeak && (
          <button
            type="button"
            onClick={onSpeak}
            aria-label={`Nghe ${theme.companionName} đọc`}
            className="shrink-0 btn-3d-theme-primary w-11 h-11 rounded-2xl flex items-center justify-center cursor-pointer"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}
