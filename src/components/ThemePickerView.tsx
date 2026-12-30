import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, Loader2, Play, Volume2 } from 'lucide-react';
import {
  APP_THEMES,
  AppTheme,
  THEME_CATEGORIES,
  ThemeCategory,
  ThemeId,
} from '../lib/themes';
import { subscribeVoiceLoading } from '../lib/sound';
import { ThemeAvatar } from './ThemeArt';

interface ThemePickerViewProps {
  activeTheme: AppTheme;
  onSelectTheme: (themeId: ThemeId) => void;
  onBackHome: () => void;
  onSpeakText: (text: string) => void;
}

export function ThemePickerView({
  activeTheme,
  onSelectTheme,
  onBackHome,
  onSpeakText,
}: ThemePickerViewProps) {
  const [category, setCategory] = useState<ThemeCategory>('all');
  const [voiceLoading, setVoiceLoading] = useState(false);

  useEffect(() => {
    return subscribeVoiceLoading(setVoiceLoading);
  }, []);

  const filteredThemes =
    category === 'all'
      ? APP_THEMES
      : APP_THEMES.filter((t) => t.categories.includes(category));

  return (
    <div className="space-y-8 sm:space-y-10 pb-16">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1
            className="font-display font-extrabold text-3xl sm:text-4xl [text-wrap:balance]"
            style={{ color: activeTheme.palette.titleColor }}
          >
            Chọn Chủ Đề Giao Diện Cho Boo
          </h1>
          <p className="text-slate-600 font-semibold text-base sm:text-lg">
            Chạm vào nhân vật Boo thích để đổi màu sắc và bạn đồng hành cho toàn bộ vương quốc.
          </p>
        </div>

        <button
          type="button"
          onClick={onBackHome}
          className="btn-3d-white font-display font-bold text-base px-5 py-2.5 rounded-full flex items-center gap-2 self-start sm:self-auto cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Về học tập</span>
        </button>
      </div>

      {/* Live Preview Stage */}
      <section
        className="relative overflow-hidden rounded-[2rem] border-4 shadow-lg p-6 sm:p-8"
        style={{
          background: activeTheme.palette.heroPatternBg,
          borderColor: activeTheme.palette.heroBorder,
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-4 flex justify-center">
            <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-[2rem] overflow-hidden border-[6px] border-white shadow-xl bg-white animate-float-gentle">
              <ThemeAvatar theme={activeTheme} className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="md:col-span-8 space-y-4 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-sm font-bold text-slate-600">
              <span>Đang sử dụng</span>
              <span aria-hidden="true">·</span>
              <span>{activeTheme.companionLabel}</span>
            </div>

            <h2
              className="font-display font-extrabold text-3xl sm:text-4xl leading-tight"
              style={{ color: activeTheme.palette.titleColor }}
            >
              {activeTheme.name}
            </h2>

            <p className="text-slate-700 font-semibold text-base sm:text-lg max-w-xl">
              {activeTheme.description}
            </p>

            {/* Color palette strip */}
            <div className="flex items-center justify-center md:justify-start gap-2.5 pt-1">
              {activeTheme.palette.swatches.map((hex, i) => (
                <span
                  key={`${activeTheme.id}-${hex}-${i}`}
                  className="w-8 h-8 rounded-full border-2 border-white shadow-sm"
                  style={{ backgroundColor: hex }}
                  title={`Màu ${hex}`}
                  aria-label={`Màu sắc ${hex}`}
                />
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <button
                type="button"
                onClick={onBackHome}
                className="btn-3d-theme-cta font-display font-extrabold text-lg px-7 py-3 rounded-full flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Học ngay với {activeTheme.companionName}</span>
              </button>

              <button
                type="button"
                onClick={() => onSpeakText(activeTheme.greetingVoice)}
                className="btn-3d-white font-display font-bold text-base px-5 py-3 rounded-full flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                {voiceLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin text-sky-500" />
                ) : (
                  <Volume2 className="w-5 h-5 text-sky-500" />
                )}
                <span>Nghe lời chào</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white/85 rounded-2xl border-2 border-slate-100 shadow-sm w-fit max-w-full">
        {THEME_CATEGORIES.map((cat) => {
          const isActive = category === cat.id;
          const catId = cat.id;
          const count =
            catId === 'all'
              ? APP_THEMES.length
              : APP_THEMES.filter((t) => t.categories.includes(catId)).length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`font-display font-bold text-sm sm:text-base px-4 py-2 rounded-xl cursor-pointer transition-all whitespace-nowrap shrink-0 ${
                isActive
                  ? 'btn-3d-theme-primary'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
              }`}
            >
              {cat.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Theme Selection Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredThemes.map((theme) => {
          const isSelected = theme.id === activeTheme.id;
          return (
            <article
              key={theme.id}
              role="button"
              tabIndex={0}
              onClick={() => onSelectTheme(theme.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectTheme(theme.id);
                }
              }}
              aria-pressed={isSelected}
              className="card-toy group flex flex-col rounded-[2rem] border-4 p-4 sm:p-5 cursor-pointer bg-white focus-visible:outline-4 focus-visible:outline-sky-400"
              style={{
                borderColor: isSelected ? theme.palette.accentColor : theme.palette.cardBorder,
                backgroundColor: isSelected ? theme.palette.pageBg : '#FFFFFF',
              }}
            >
              <div
                className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.4rem] border-2 border-white shadow-inner"
                style={{ background: theme.palette.heroPatternBg }}
              >
                <div className="w-full h-full transition-transform duration-300 group-hover:scale-105">
                  <ThemeAvatar theme={theme} className="w-full h-full object-cover object-center" />
                </div>
                {isSelected && (
                  <div
                    className="absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md border-2 border-white"
                    style={{ backgroundColor: theme.palette.accentColor }}
                    aria-label="Đang chọn chủ đề này"
                  >
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                )}
              </div>

              <div className="flex-1 flex flex-col justify-between pt-4 px-1 space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className="font-display font-extrabold text-2xl leading-snug"
                      style={{ color: theme.palette.titleColor }}
                    >
                      {theme.name}
                    </h3>
                    <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
                      {theme.palette.swatches.slice(0, 3).map((hex, idx) => (
                        <span
                          key={`${theme.id}-dot-${idx}`}
                          className="w-4 h-4 rounded-full border border-slate-200"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-slate-600 font-semibold text-sm leading-snug">
                    {theme.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="text-xs font-bold text-slate-500 truncate">
                    {theme.companionLabel}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectTheme(theme.id);
                    }}
                    className={`font-display font-bold text-sm px-4 py-2 rounded-full cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                      isSelected ? 'btn-3d-white text-slate-800' : 'text-white shadow-md'
                    }`}
                    style={
                      isSelected
                        ? { borderColor: theme.palette.accentColor, color: theme.palette.titleColor }
                        : {
                            background: `linear-gradient(180deg, ${theme.palette.primaryFrom} 0%, ${theme.palette.primaryTo} 100%)`,
                            color: theme.palette.primaryText,
                            boxShadow: `0 4px 0 ${theme.palette.primaryShadow}`,
                          }
                    }
                  >
                    {isSelected && <Check className="w-4 h-4" />}
                    <span>{isSelected ? 'Đang dùng' : 'Chọn chủ đề'}</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
