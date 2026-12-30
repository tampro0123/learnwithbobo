import React, { useEffect, useState } from 'react';
import { ArrowRight, Loader2, Palette, Play, ShieldCheck, Star, Volume2 } from 'lucide-react';
import { LearningProgress, ModuleId, STICKERS, TOPICS, TopicId } from '../lib/types';
import { getTopicProgress } from '../lib/storage';
import { subscribeVoiceLoading } from '../lib/sound';
import { useAppTheme } from './ThemeContext';
import { ThemeAvatar } from './ThemeArt';
import {
  AnimalsCardArt,
  HabitsCardArt,
  ShapesCardArt,
  SpatialCardArt,
  ThinkingCardArt,
} from './CartoonArt';

interface HomeViewProps {
  progress: LearningProgress;
  onNavigate: (module: ModuleId) => void;
  onSpeakGreeting: () => void;
}

export function HomeView({ progress, onNavigate, onSpeakGreeting }: HomeViewProps) {
  const theme = useAppTheme();
  const [voiceLoading, setVoiceLoading] = useState(false);

  useEffect(() => {
    return subscribeVoiceLoading(setVoiceLoading);
  }, []);

  const nextSticker = STICKERS.find((s) => progress.stars < s.requiredStars);
  const starsToNext = nextSticker ? nextSticker.requiredStars - progress.stars : 0;

  const overallStats = TOPICS.reduce(
    (acc, t) => {
      const p = getTopicProgress(progress, t.id);
      return { done: acc.done + p.done, total: acc.total + p.total };
    },
    { done: 0, total: 0 },
  );
  const overallPercent =
    overallStats.total > 0 ? Math.round((overallStats.done / overallStats.total) * 100) : 0;

  const handleExplore = (id: TopicId) => {
    onNavigate(id);
  };

  return (
    <div className="space-y-10 sm:space-y-14 pb-16">
      {/* Magical Hero Stage */}
      <section
        className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] border-4 shadow-xl"
        style={{
          background: theme.palette.heroPatternBg,
          borderColor: theme.palette.heroBorder,
        }}
      >
        {theme.heroBgImage && (
          <img
            src={theme.heroBgImage}
            alt="Công viên cầu vồng Vương Quốc Của Boo"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(90deg, ${theme.palette.heroOverlayFrom} 0%, ${theme.palette.heroOverlayVia} 55%, ${theme.palette.heroOverlayTo} 100%)`,
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 lg:p-12">
          {/* Left Greeting Copy */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <h1
              className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.4rem] leading-[1.12] [text-wrap:balance]"
              style={{ color: theme.palette.titleColor }}
            >
              Xin chào bé Boo!
              <span
                className="block mt-1"
                style={{ color: theme.palette.accentColor }}
              >
                {theme.greetingHeadline}
              </span>
            </h1>

            <p className="font-body font-semibold text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {theme.greetingSubline}
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('numbers')}
                className="btn-3d-theme-cta font-display font-extrabold text-xl sm:text-2xl px-8 sm:px-10 py-4 rounded-full flex items-center gap-3 cursor-pointer whitespace-nowrap"
              >
                <Play className="w-6 h-6 fill-current" />
                <span>BẮT ĐẦU HỌC</span>
              </button>

              <button
                type="button"
                onClick={onSpeakGreeting}
                className="btn-3d-white font-display font-bold text-base sm:text-lg px-5 py-4 rounded-full flex items-center gap-2 cursor-pointer whitespace-nowrap"
                aria-label={`Nghe ${theme.companionName} chào Boo`}
              >
                {voiceLoading ? (
                  <Loader2 className="w-5 h-5 text-sky-500 animate-spin" />
                ) : (
                  <Volume2 className="w-5 h-5 text-sky-500" />
                )}
                <span>
                  {voiceLoading
                    ? `${theme.companionName} đang nói...`
                    : `Nghe ${theme.companionName} chào`}
                </span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1 text-sm font-bold text-slate-600 pt-1">
              <span>{progress.stars} ngôi sao</span>
              <span aria-hidden="true">·</span>
              <span>{progress.unlockedStickers.length}/{STICKERS.length} sticker</span>
              <span aria-hidden="true">·</span>
              <span>Tiến độ: {overallStats.done}/{overallStats.total} bài ({overallPercent}%)</span>
              {nextSticker && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Còn {starsToNext} sao mở {nextSticker.name}</span>
                </>
              )}
            </div>
          </div>

          {/* Right Companion Character */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative animate-float-gentle">
              <div className="w-56 h-56 sm:w-68 sm:h-68 lg:w-72 lg:h-72 rounded-[2.5rem] overflow-hidden border-[6px] border-white shadow-2xl bg-white">
                <ThemeAvatar theme={theme} className="w-full h-full object-cover" />
              </div>
              <div className="mt-3 text-center">
                <span
                  className="font-display font-extrabold text-xl"
                  style={{ color: theme.palette.titleColor }}
                >
                  {theme.companionLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9 Learning Worlds Grid */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2
              className="font-display font-extrabold text-2xl sm:text-4xl"
              style={{ color: theme.palette.titleColor }}
            >
              9 Khu Vui Chơi Của Boo
            </h2>
            <p className="text-slate-600 font-semibold text-base sm:text-lg">
              Boo đã hoàn thành {overallStats.done}/{overallStats.total} bài học ({overallPercent}%)
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => onNavigate('themes')}
              className="btn-3d-white font-display font-bold text-sm sm:text-base px-4 py-2.5 rounded-full flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Palette className="w-5 h-5" style={{ color: theme.palette.accentColor }} />
              <span>Đổi chủ đề ({theme.name})</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('stickers')}
              className="btn-3d-white font-display font-bold text-sm sm:text-base px-4 py-2.5 rounded-full flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
              <span>Bộ sưu tập Sticker</span>
            </button>
          </div>
        </div>

        {/* Overall kingdom progress bar */}
        <div
          className="bg-white rounded-2xl border-2 shadow-sm p-4 flex items-center gap-4"
          style={{ borderColor: theme.palette.cardBorder }}
        >
          <span className="font-display font-bold text-slate-700 whitespace-nowrap text-sm sm:text-base">
            Hành trình của Boo
          </span>
          <div className="flex-1 h-4 rounded-full bg-slate-100 overflow-hidden shadow-inner">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${overallPercent}%`,
                background: theme.palette.progressGradient,
              }}
            />
          </div>
          <span
            className="font-display font-extrabold tabular-nums whitespace-nowrap text-sm sm:text-base"
            style={{ color: theme.palette.accentColor }}
          >
            {overallPercent}%
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {TOPICS.map((topic) => {
            const tp = getTopicProgress(progress, topic.id);
            return (
              <article
                key={topic.id}
                onClick={() => handleExplore(topic.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleExplore(topic.id);
                  }
                }}
                className={`card-toy group flex flex-col rounded-[2rem] border-4 ${topic.accentBorder} ${topic.cardBg} p-4 sm:p-5 cursor-pointer focus-visible:outline-4 focus-visible:outline-sky-400`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.4rem] bg-white border-2 border-white shadow-inner">
                  {topic.image ? (
                    <img
                      src={topic.image}
                      alt={topic.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : topic.id === 'spatial' ? (
                    <div className="w-full h-full transition-transform duration-300 group-hover:scale-105">
                      <SpatialCardArt />
                    </div>
                  ) : topic.id === 'thinking' ? (
                    <div className="w-full h-full transition-transform duration-300 group-hover:scale-105">
                      <ThinkingCardArt />
                    </div>
                  ) : topic.id === 'animals' ? (
                    <div className="w-full h-full transition-transform duration-300 group-hover:scale-105">
                      <AnimalsCardArt />
                    </div>
                  ) : topic.id === 'shapes' ? (
                    <div className="w-full h-full transition-transform duration-300 group-hover:scale-105">
                      <ShapesCardArt />
                    </div>
                  ) : (
                    <div className="w-full h-full transition-transform duration-300 group-hover:scale-105">
                      <HabitsCardArt />
                    </div>
                  )}
                </div>

                <div className="flex-1 flex flex-col justify-between pt-4 px-1 space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="font-display font-extrabold text-2xl text-[#2D3B55] leading-snug">
                      {topic.title}
                    </h3>
                    <p className="text-slate-600 font-semibold text-sm sm:text-base leading-snug">
                      {topic.description}
                    </p>
                  </div>

                  {/* Per-topic real lesson progress bar */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-600">
                      <span>Tiến độ: {tp.done}/{tp.total} bài</span>
                      <span className="tabular-nums">{tp.percent}%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-white/90 overflow-hidden shadow-inner">
                      <div
                        className={`h-full rounded-full ${topic.barColor} transition-all duration-500`}
                        style={{ width: `${tp.percent}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-end pt-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleExplore(topic.id);
                      }}
                      className={`${topic.btnClass} font-display font-bold text-base px-5 py-2.5 rounded-full flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0`}
                    >
                      <span>Khám phá</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Quiet parent corner banner */}
      <section className="rounded-[2rem] bg-white border-2 border-slate-100 shadow-sm p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#E0F2FE] text-sky-600 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-display font-bold text-xl text-[#2D3B55]">
              Góc dành cho Ba Mẹ của Boo
            </h3>
            <p className="text-slate-600 font-semibold text-sm sm:text-base mt-0.5 max-w-xl">
              An toàn cho bé 3–5 tuổi · Không quảng cáo · Lưu tiến độ của Boo ngay trên thiết bị này.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('parents')}
          className="btn-3d-white font-display font-bold text-base px-6 py-3 rounded-full cursor-pointer whitespace-nowrap shrink-0"
        >
          Mở báo cáo ba mẹ
        </button>
      </section>
    </div>
  );
}
