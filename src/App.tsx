/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Home, Music, Palette, ShieldCheck, Star, Volume2, VolumeX } from 'lucide-react';
import { LearningProgress, ModuleId, STICKERS, TopicId } from './lib/types';
import { getThemeById, ThemeId } from './lib/themes';
import {
  DEFAULT_PROGRESS,
  loadProgress,
  recordActivityResult,
  saveProgress,
} from './lib/storage';
import {
  playStickerUnlock,
  playTap,
  setBackgroundMusic,
  setVoiceErrorHandler,
  speakVi,
  stopSpeaking,
  VoiceNotice,
} from './lib/sound';
import { ConfettiBurst } from './components/ConfettiBurst';
import { StickerSvg } from './components/CartoonArt';
import { HomeView } from './components/HomeView';
import { NumbersModule } from './components/NumbersModule';
import { MathModule } from './components/MathModule';
import { ColorsModule } from './components/ColorsModule';
import { AlphabetModule } from './components/AlphabetModule';
import { SpatialModule } from './components/SpatialModule';
import { ThinkingModule } from './components/ThinkingModule';
import { AnimalsModule } from './components/AnimalsModule';
import { ShapesModule } from './components/ShapesModule';
import { HabitsModule } from './components/HabitsModule';
import { StickerAlbumView } from './components/StickerAlbumView';
import { ParentDashboardView } from './components/ParentDashboardView';
import { ThemePickerView } from './components/ThemePickerView';
import { ThemeProvider } from './components/ThemeContext';
import { ThemeBackdropMotifs } from './components/ThemeArt';

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleId>('home');
  const [progress, setProgress] = useState<LearningProgress>(() => loadProgress());
  const [confettiKey, setConfettiKey] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const [unlockedStickerId, setUnlockedStickerId] = useState<string | null>(null);
  const [voiceError, setVoiceError] = useState<VoiceNotice | null>(null);
  const activeTheme = getThemeById(progress.selectedTheme);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    const root = document.documentElement;
    const p = activeTheme.palette;
    root.style.setProperty('--theme-bg', p.pageBg);
    root.style.setProperty('--theme-cta-from', p.ctaFrom);
    root.style.setProperty('--theme-cta-to', p.ctaTo);
    root.style.setProperty('--theme-cta-shadow', p.ctaShadow);
    root.style.setProperty('--theme-cta-text', p.ctaText);
    root.style.setProperty('--theme-primary-from', p.primaryFrom);
    root.style.setProperty('--theme-primary-to', p.primaryTo);
    root.style.setProperty('--theme-primary-shadow', p.primaryShadow);
    root.style.setProperty('--theme-primary-text', p.primaryText);
    document.body.style.backgroundColor = p.pageBg;
  }, [activeTheme]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setProgress((prev) => ({
          ...prev,
          totalSeconds: prev.totalSeconds + 5,
          totalMinutes: Math.round((prev.totalSeconds + 5) / 60),
        }));
      }
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    setVoiceErrorHandler((notice) => {
      setVoiceError(notice);
    });
    return () => {
      setVoiceErrorHandler(null);
      setBackgroundMusic(false);
      stopSpeaking();
    };
  }, []);

  const triggerConfetti = () => {
    setConfettiKey((k) => k + 1);
    setCelebrating(true);
    window.setTimeout(() => setCelebrating(false), 2400);
  };

  const handleNavigate = (module: ModuleId) => {
    playTap(progress.soundEnabled);
    stopSpeaking();
    setActiveModule(module);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEarnStar = (
    topic: TopicId,
    activity: string,
    skill: string,
    itemKey?: string,
  ) => {
    setProgress((prev) => {
      const { next, newlyUnlocked } = recordActivityResult(
        prev,
        topic,
        activity,
        skill,
        1,
        itemKey,
      );
      if (newlyUnlocked.length > 0) {
        const stickerId = newlyUnlocked[0];
        window.setTimeout(() => {
          setUnlockedStickerId(stickerId);
          playStickerUnlock(prev.soundEnabled);
          const item = STICKERS.find((s) => s.id === stickerId);
          if (item) {
            speakVi(`Chúc mừng bé Boo đã mở khóa sticker ${item.name}!`, prev.soundEnabled);
          }
        }, 650);
      }
      return next;
    });
  };

  const toggleSound = () => {
    setProgress((prev) => {
      const next = !prev.soundEnabled;
      if (!next) stopSpeaking();
      else playTap(true);
      return { ...prev, soundEnabled: next };
    });
  };

  const toggleMusic = () => {
    setProgress((prev) => {
      const next = !prev.musicEnabled;
      setBackgroundMusic(next);
      playTap(prev.soundEnabled);
      return { ...prev, musicEnabled: next };
    });
  };

  const handleResetProgress = () => {
    setBackgroundMusic(false);
    setProgress({ ...DEFAULT_PROGRESS });
  };

  const handleSelectTheme = (themeId: ThemeId) => {
    stopSpeaking();
    setProgress((prev) => ({ ...prev, selectedTheme: themeId }));
  };

  const unlockedSticker = unlockedStickerId
    ? STICKERS.find((s) => s.id === unlockedStickerId) || null
    : null;

  const isLearningTab =
    activeModule !== 'themes' && activeModule !== 'stickers' && activeModule !== 'parents';

  return (
    <ThemeProvider theme={activeTheme}>
    <div
      className="min-h-screen text-slate-700 relative overflow-x-clip transition-colors duration-300"
      style={{ backgroundColor: activeTheme.palette.pageBg }}
    >
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
        <div
          className="absolute -top-24 -left-24 w-72 h-72 rounded-full blur-3xl transition-colors duration-500"
          style={{ backgroundColor: activeTheme.palette.blob1 }}
        />
        <div
          className="absolute top-1/3 -right-24 w-80 h-80 rounded-full blur-3xl transition-colors duration-500"
          style={{ backgroundColor: activeTheme.palette.blob2 }}
        />
        <div
          className="absolute bottom-0 left-1/4 w-96 h-72 rounded-full blur-3xl transition-colors duration-500"
          style={{ backgroundColor: activeTheme.palette.blob3 }}
        />
      </div>

      <ThemeBackdropMotifs motif={activeTheme.motif} />

      <ConfettiBurst key={confettiKey} active={celebrating} />

      <header
        className="sticky top-0 z-40 backdrop-blur-md border-b-2 transition-colors duration-300"
        style={{
          backgroundColor: activeTheme.palette.headerBg,
          borderColor: activeTheme.palette.headerBorder,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4 sm:gap-8">
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-4 focus-visible:outline-sky-300 rounded-xl"
          >
            <span
              className="font-display font-extrabold text-lg sm:text-2xl tracking-tight"
              style={{ color: activeTheme.palette.titleColor }}
            >
              Vương Quốc Của Boo
            </span>
          </button>

          {/* Desktop single-row navigation tabs */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-1.5 p-1 rounded-2xl bg-white/75 border border-slate-200/70 shadow-sm shrink-0"
          >
            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className={`font-display font-bold text-sm lg:text-base px-4 py-1.5 rounded-xl flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 transition-all ${
                isLearningTab ? 'btn-3d-theme-primary' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Học tập</span>
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('themes')}
              className={`font-display font-bold text-sm lg:text-base px-4 py-1.5 rounded-xl flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 transition-all ${
                activeModule === 'themes'
                  ? 'btn-3d-theme-primary'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Palette className="w-4 h-4" />
              <span>Chủ đề</span>
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('stickers')}
              className={`font-display font-bold text-sm lg:text-base px-4 py-1.5 rounded-xl flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 transition-all ${
                activeModule === 'stickers'
                  ? 'btn-3d-theme-primary'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Star className="w-4 h-4" />
              <span>Sticker</span>
            </button>
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('stickers')}
              className="btn-3d-white font-display font-extrabold text-sm px-3 py-2 rounded-full flex items-center gap-1 cursor-pointer whitespace-nowrap tabular-nums"
              aria-label="Mở bộ sưu tập sticker và số ngôi sao"
            >
              <Star className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 fill-amber-400" />
              <span>{progress.stars}</span>
            </button>

            <button
              type="button"
              onClick={toggleSound}
              aria-label={progress.soundEnabled ? 'Tắt giọng đọc tiếng Việt' : 'Bật giọng đọc tiếng Việt'}
              title={progress.soundEnabled ? 'Giọng đọc Google (Tiếng Việt): Bật' : 'Giọng đọc Google (Tiếng Việt): Tắt'}
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center cursor-pointer transition-all shrink-0 ${
                progress.soundEnabled ? 'btn-3d-theme-primary' : 'btn-3d-white text-slate-400'
              }`}
            >
              {progress.soundEnabled ? (
                <Volume2 className="w-5 h-5" />
              ) : (
                <VolumeX className="w-5 h-5" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleMusic}
              aria-label={progress.musicEnabled ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
              title={progress.musicEnabled ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center cursor-pointer transition-all shrink-0 ${
                progress.musicEnabled ? 'btn-3d-pink' : 'btn-3d-white text-slate-400'
              }`}
            >
              <Music className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => handleNavigate('parents')}
              className="btn-3d-white font-display font-bold text-sm px-3 sm:px-3.5 py-2 rounded-full flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              aria-label="Khu vực dành cho ba mẹ"
            >
              <ShieldCheck className="w-5 h-5 text-sky-600" />
              <span className="hidden lg:inline">Ba mẹ</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-5 sm:pt-8">
        {/* Mobile navigation tabs */}
        <nav
          aria-label="Điều hướng trên điện thoại"
          className="md:hidden grid grid-cols-3 gap-2 mb-5 p-1.5 rounded-2xl bg-white/85 border border-slate-200/80 shadow-sm"
        >
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className={`font-display font-bold text-sm py-2 px-2 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
              isLearningTab ? 'btn-3d-theme-primary' : 'text-slate-600'
            }`}
          >
            <Home className="w-4 h-4 shrink-0" />
            <span>Học tập</span>
          </button>
          <button
            type="button"
            onClick={() => handleNavigate('themes')}
            className={`font-display font-bold text-sm py-2 px-2 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeModule === 'themes' ? 'btn-3d-theme-primary' : 'text-slate-600'
            }`}
          >
            <Palette className="w-4 h-4 shrink-0" />
            <span>Chủ đề</span>
          </button>
          <button
            type="button"
            onClick={() => handleNavigate('stickers')}
            className={`font-display font-bold text-sm py-2 px-2 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeModule === 'stickers' ? 'btn-3d-theme-primary' : 'text-slate-600'
            }`}
          >
            <Star className="w-4 h-4 shrink-0" />
            <span>Sticker</span>
          </button>
        </nav>

        {voiceError && (
          <div className="mb-5 rounded-2xl bg-amber-50 border-2 border-amber-200 px-4 py-3 flex items-center justify-between gap-3 text-sm font-bold text-amber-900">
            <span>{voiceError.message}</span>
            <button
              type="button"
              onClick={() => setVoiceError(null)}
              className="text-amber-700 hover:text-amber-900 cursor-pointer whitespace-nowrap"
            >
              Đóng
            </button>
          </div>
        )}
        {activeModule === 'home' && (
          <HomeView
            progress={progress}
            onNavigate={handleNavigate}
            onSpeakGreeting={() => speakVi(activeTheme.greetingVoice, progress.soundEnabled)}
          />
        )}

        {activeModule === 'themes' && (
          <ThemePickerView
            activeTheme={activeTheme}
            onSelectTheme={handleSelectTheme}
            onBackHome={() => handleNavigate('home')}
            onSpeakText={(text) => speakVi(text, progress.soundEnabled)}
          />
        )}

        {activeModule === 'numbers' && (
          <NumbersModule
            soundEnabled={progress.soundEnabled}
            completedIds={progress.completedItems.numbers}
            onBack={() => handleNavigate('home')}
            onEarnStar={handleEarnStar}
            onCelebrate={triggerConfetti}
          />
        )}

        {activeModule === 'math' && (
          <MathModule
            soundEnabled={progress.soundEnabled}
            completedCount={progress.topicCompletions.math}
            onBack={() => handleNavigate('home')}
            onEarnStar={handleEarnStar}
            onCelebrate={triggerConfetti}
          />
        )}

        {activeModule === 'colors' && (
          <ColorsModule
            soundEnabled={progress.soundEnabled}
            completedIds={progress.completedItems.colors}
            onBack={() => handleNavigate('home')}
            onEarnStar={handleEarnStar}
            onCelebrate={triggerConfetti}
          />
        )}

        {activeModule === 'alphabet' && (
          <AlphabetModule
            soundEnabled={progress.soundEnabled}
            completedIds={progress.completedItems.alphabet}
            onBack={() => handleNavigate('home')}
            onEarnStar={handleEarnStar}
            onCelebrate={triggerConfetti}
          />
        )}

        {activeModule === 'spatial' && (
          <SpatialModule
            soundEnabled={progress.soundEnabled}
            completedIds={progress.completedItems.spatial}
            onBack={() => handleNavigate('home')}
            onEarnStar={handleEarnStar}
            onCelebrate={triggerConfetti}
          />
        )}

        {activeModule === 'thinking' && (
          <ThinkingModule
            soundEnabled={progress.soundEnabled}
            completedIds={progress.completedItems.thinking}
            onBack={() => handleNavigate('home')}
            onEarnStar={handleEarnStar}
            onCelebrate={triggerConfetti}
          />
        )}

        {activeModule === 'animals' && (
          <AnimalsModule
            soundEnabled={progress.soundEnabled}
            completedIds={progress.completedItems.animals}
            onBack={() => handleNavigate('home')}
            onEarnStar={handleEarnStar}
            onCelebrate={triggerConfetti}
          />
        )}

        {activeModule === 'shapes' && (
          <ShapesModule
            soundEnabled={progress.soundEnabled}
            completedIds={progress.completedItems.shapes}
            onBack={() => handleNavigate('home')}
            onEarnStar={handleEarnStar}
            onCelebrate={triggerConfetti}
          />
        )}

        {activeModule === 'habits' && (
          <HabitsModule
            soundEnabled={progress.soundEnabled}
            completedIds={progress.completedItems.habits}
            onBack={() => handleNavigate('home')}
            onEarnStar={handleEarnStar}
            onCelebrate={triggerConfetti}
          />
        )}

        {activeModule === 'stickers' && (
          <StickerAlbumView progress={progress} onBack={() => handleNavigate('home')} />
        )}

        {activeModule === 'parents' && (
          <ParentDashboardView
            progress={progress}
            onBack={() => handleNavigate('home')}
            onReset={handleResetProgress}
            onOpenTopic={(topic) => handleNavigate(topic)}
          />
        )}
      </main>

      <footer
        className="relative z-10 border-t py-6 px-4 text-center text-sm font-semibold text-slate-500 transition-colors duration-300"
        style={{ borderColor: activeTheme.palette.footerBorder }}
      >
        Vương Quốc Bé Yêu – Dành riêng cho bé Boo · Đang dùng chủ đề {activeTheme.name}
      </footer>

      {unlockedSticker && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-[2.5rem] border-[6px] border-[#FDE047] shadow-2xl p-8 max-w-sm w-full text-center space-y-5 animate-pop-in">
            <h2 className="font-display font-extrabold text-3xl text-amber-600">
              Hoan hô bé Boo!
            </h2>
            <p className="font-bold text-slate-600 text-lg">
              Boo vừa mở khóa được sticker mới nè:
            </p>
            <div
              className="w-36 h-36 mx-auto rounded-full flex items-center justify-center border-4 border-white shadow-lg animate-wiggle-happy"
              style={{ backgroundColor: unlockedSticker.bg }}
            >
              <StickerSvg kind={unlockedSticker.kind} className="w-26 h-26" />
            </div>
            <p className="font-display font-extrabold text-2xl text-slate-800">
              {unlockedSticker.name}
            </p>
            <div className="flex flex-col gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setUnlockedStickerId(null);
                  handleNavigate('stickers');
                }}
                className="btn-3d-amber font-display font-extrabold text-lg py-3.5 rounded-full cursor-pointer"
              >
                Xem bộ sưu tập Sticker
              </button>
              <button
                type="button"
                onClick={() => setUnlockedStickerId(null)}
                className="btn-3d-white font-display font-bold text-base py-3 rounded-full cursor-pointer"
              >
                Chơi tiếp nào!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </ThemeProvider>
  );
}
