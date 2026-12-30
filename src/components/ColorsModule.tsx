import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, RefreshCw, Volume2 } from 'lucide-react';
import { BoboHelper } from './BoboHelper';
import { LessonProgressBar } from './LessonProgressBar';
import { COLORS_DATA, ColorEntry } from '../data/curriculum';
import { ENCOURAGE_MESSAGES, PRAISE_MESSAGES, TopicId } from '../lib/types';
import { playGentleRetry, playPop, playSuccess, playTap, speakVi } from '../lib/sound';

type ColorsTab = 'learn' | 'findObject' | 'balloon' | 'match';

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(arr: T[]): T[] {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

function pickFourColors(target: ColorEntry): ColorEntry[] {
  const others = shuffle(COLORS_DATA.filter((c) => c.id !== target.id)).slice(0, 3);
  return shuffle([target, ...others]);
}

export function ColorsModule({
  soundEnabled,
  completedIds,
  onBack,
  onEarnStar,
  onCelebrate,
}: {
  soundEnabled: boolean;
  completedIds: string[];
  onBack: () => void;
  onEarnStar: (topic: TopicId, activity: string, skill: string, itemKey?: string) => void;
  onCelebrate: () => void;
}) {
  const [tab, setTab] = useState<ColorsTab>('learn');
  const [selectedColor, setSelectedColor] = useState<ColorEntry>(COLORS_DATA[0]);

  // Quiz states shared smoothly per tab
  const [targetColor, setTargetColor] = useState<ColorEntry>(COLORS_DATA[0]);
  const [options, setOptions] = useState<ColorEntry[]>(() => pickFourColors(COLORS_DATA[0]));
  const [targetItemIdx, setTargetItemIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [feedback, setFeedback] = useState<{ msg: string; mood: 'happy' | 'cheer' | 'encourage' }>({
    msg: 'Chọn một màu sắc để khám phá cùng Bobo nhé!',
    mood: 'happy',
  });

  const setupQuiz = (mode: ColorsTab) => {
    const target = COLORS_DATA[rand(0, COLORS_DATA.length - 1)];
    setTargetColor(target);
    setOptions(pickFourColors(target));
    setTargetItemIdx(rand(0, target.items.length - 1));
    setSolved(false);

    let msg = '';
    if (mode === 'findObject') {
      msg = `Bé hãy tìm đồ vật có ${target.name.toLowerCase()} nhé!`;
    } else if (mode === 'balloon') {
      msg = `Bobo nhờ bé chọn quả bóng ${target.name.toLowerCase()} nhé!`;
    } else if (mode === 'match') {
      msg = `Đồ vật này có màu gì vậy bé nhỉ?`;
    }
    if (msg) {
      setFeedback({ msg, mood: 'happy' });
      speakVi(msg, soundEnabled);
    }
  };

  useEffect(() => {
    if (tab !== 'learn') {
      setupQuiz(tab);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const handleSelectColorLearn = (c: ColorEntry) => {
    setSelectedColor(c);
    playPop(soundEnabled);
    speakVi(`${c.spoken}. Ví dụ như ${c.items[0].label}.`, soundEnabled);
  };

  const handleAnswer = (picked: ColorEntry) => {
    if (solved) return;
    if (picked.id === targetColor.id) {
      setSolved(true);
      const praise = PRAISE_MESSAGES[rand(0, PRAISE_MESSAGES.length - 1)];
      setFeedback({ msg: `${praise} Đây đúng là ${targetColor.name.toLowerCase()}!`, mood: 'cheer' });
      playSuccess(soundEnabled);
      speakVi(`Đúng rồi! ${targetColor.name}! ${praise}`, soundEnabled);
      onCelebrate();
      onEarnStar('colors', `Nhận biết ${targetColor.name.toLowerCase()}`, 'Nhận biết 10 màu sắc cơ bản', targetColor.id);
    } else {
      const msg = ENCOURAGE_MESSAGES[rand(0, ENCOURAGE_MESSAGES.length - 1)];
      setFeedback({ msg, mood: 'encourage' });
      playGentleRetry(soundEnabled);
      speakVi(msg, soundEnabled);
    }
  };

  return (
    <div className="space-y-6 pb-16 animate-pop-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            playTap(soundEnabled);
            onBack();
          }}
          className="btn-3d-white font-display font-bold text-base px-5 py-2.5 rounded-full flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Về trang chủ</span>
        </button>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#6D28D9]">
          Boo Khám Phá Màu Sắc
        </h1>
      </div>

      <LessonProgressBar
        label="Tiến độ khám phá 10 màu sắc"
        done={completedIds.length}
        total={COLORS_DATA.length}
        accentClass="from-purple-400 to-pink-400"
        bgClass="bg-[#F3ECFF] border-[#DDD0FF]"
        textClass="text-purple-900"
      />

      {/* Mode Tabs */}
      <div className="flex flex-wrap items-center gap-2 bg-[#F3ECFF] p-2 rounded-[1.6rem] border-2 border-[#DDD0FF]">
        {[
          { id: 'learn' as ColorsTab, label: 'Học 10 màu' },
          { id: 'findObject' as ColorsTab, label: 'Tìm đồ vật' },
          { id: 'balloon' as ColorsTab, label: 'Chọn bóng bay' },
          { id: 'match' as ColorsTab, label: 'Ghép màu đúng' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              playTap(soundEnabled);
              setTab(item.id);
            }}
            className={`font-display font-bold text-sm sm:text-base px-4 sm:px-5 py-2.5 rounded-full cursor-pointer whitespace-nowrap ${
              tab === item.id ? 'btn-3d-lavender' : 'text-purple-900/75 hover:bg-white/70'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'learn' && (
        <div className="space-y-6">
          {/* Selected Color Showcase */}
          <div
            className="rounded-[2rem] border-4 shadow-lg p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center transition-colors"
            style={{ backgroundColor: selectedColor.lightBg, borderColor: selectedColor.borderColor }}
          >
            <div className="md:col-span-5 flex flex-col items-center text-center gap-4">
              <button
                type="button"
                onClick={() => {
                  playPop(soundEnabled);
                  speakVi(selectedColor.spoken, soundEnabled);
                }}
                className="w-36 h-36 sm:w-44 sm:h-44 rounded-[2.5rem] border-[6px] border-white shadow-xl transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                style={{ backgroundColor: selectedColor.hex }}
                aria-label={`Nghe đọc ${selectedColor.name}`}
              />
              <h2
                className="font-display font-extrabold text-3xl sm:text-4xl"
                style={{ color: selectedColor.textColor }}
              >
                {selectedColor.name}
              </h2>
              <button
                type="button"
                onClick={() => speakVi(selectedColor.spoken, soundEnabled)}
                className="btn-3d-white font-display font-bold text-base px-6 py-2.5 rounded-full flex items-center gap-2 cursor-pointer"
              >
                <Volume2 className="w-5 h-5 text-purple-600" />
                <span>Nghe tên màu</span>
              </button>
            </div>

            <div className="md:col-span-7 space-y-4">
              <p className="font-display font-bold text-xl" style={{ color: selectedColor.textColor }}>
                Những đồ vật có {selectedColor.name.toLowerCase()}:
              </p>
              <div className="grid grid-cols-2 gap-4">
                {selectedColor.items.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      playPop(soundEnabled);
                      speakVi(item.label, soundEnabled);
                    }}
                    className="bg-white rounded-3xl p-4 shadow-sm border-2 border-white flex flex-col items-center gap-2 hover:scale-[1.03] active:scale-95 transition-transform cursor-pointer"
                  >
                    <span className="text-5xl sm:text-6xl leading-none" role="img" aria-label={item.label}>
                      {item.emoji}
                    </span>
                    <span className="font-display font-bold text-slate-700 text-base sm:text-lg">
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onEarnStar('colors', `Học ${selectedColor.name.toLowerCase()}`, 'Khám phá màu sắc', selectedColor.id);
                    onCelebrate();
                    playSuccess(soundEnabled);
                    const nextIdx = (COLORS_DATA.findIndex((c) => c.id === selectedColor.id) + 1) % COLORS_DATA.length;
                    handleSelectColorLearn(COLORS_DATA[nextIdx]);
                  }}
                  className="btn-3d-amber font-display font-bold text-base px-6 py-3 rounded-full cursor-pointer"
                >
                  Học xong, sang màu tiếp theo!
                </button>
              </div>
            </div>
          </div>

          {/* Color Palette Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
            {COLORS_DATA.map((c) => {
              const active = c.id === selectedColor.id;
              const isDone = completedIds.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleSelectColorLearn(c)}
                  className={`relative rounded-3xl p-3 bg-white border-4 shadow-sm flex flex-col items-center gap-2 cursor-pointer transition-all ${
                    active ? 'border-purple-400 scale-105 shadow-md' : 'border-slate-100 hover:scale-[1.02]'
                  }`}
                >
                  {isDone && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 absolute top-2 right-2" />
                  )}
                  <span
                    className="w-12 h-12 rounded-2xl border-2 border-slate-200/70 shadow-inner"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span className="font-display font-bold text-sm sm:text-base text-slate-700">
                    {c.name.replace('Màu ', '')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {tab !== 'learn' && (
        <div className="space-y-6">
          <BoboHelper
            message={feedback.msg}
            mood={feedback.mood}
            onSpeak={() => speakVi(feedback.msg, soundEnabled)}
          />

          <div className="bg-white rounded-[2rem] border-4 border-[#DDD0FF] shadow-lg p-6 sm:p-10 space-y-8">
            {/* Prompt Showcase */}
            {(tab === 'findObject' || tab === 'balloon') && (
              <div className="flex flex-col items-center gap-3">
                <div className="flex items-center gap-4">
                  <span
                    className="w-14 h-14 rounded-2xl border-4 border-white shadow-md"
                    style={{ backgroundColor: targetColor.hex }}
                  />
                  <span
                    className="font-display font-extrabold text-3xl sm:text-4xl"
                    style={{ color: targetColor.textColor }}
                  >
                    {targetColor.name}
                  </span>
                </div>
              </div>
            )}

            {tab === 'match' && (
              <div className="flex flex-col items-center gap-3 py-4 rounded-[1.75rem] bg-[#F8F5FF]">
                <span className="text-7xl sm:text-8xl leading-none" role="img" aria-label={targetColor.items[targetItemIdx].label}>
                  {targetColor.items[targetItemIdx].emoji}
                </span>
                <p className="font-display font-extrabold text-2xl text-slate-700">
                  {targetColor.items[targetItemIdx].label}
                </p>
              </div>
            )}

            {/* Answer Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 max-w-3xl mx-auto">
              {options.map((c) => {
                const isTarget = c.id === targetColor.id;
                if (tab === 'findObject') {
                  const obj = c.items[0];
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleAnswer(c)}
                      className={`rounded-[1.75rem] p-5 border-4 flex flex-col items-center gap-2 cursor-pointer transition-all hover:scale-105 ${
                        solved && isTarget
                          ? 'bg-[#DCFCE7] border-[#22C55E]'
                          : 'bg-[#FFFDF7] border-slate-100 shadow-md'
                      }`}
                    >
                      <span className="text-6xl leading-none" role="img" aria-label={obj.label}>
                        {obj.emoji}
                      </span>
                      <span className="font-display font-bold text-base text-slate-700">{obj.label}</span>
                    </button>
                  );
                }

                if (tab === 'balloon') {
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleAnswer(c)}
                      className={`rounded-[1.75rem] p-5 border-4 flex flex-col items-center gap-2 cursor-pointer transition-all hover:-translate-y-2 ${
                        solved && isTarget
                          ? 'bg-[#DCFCE7] border-[#22C55E]'
                          : 'bg-white border-slate-100 shadow-md'
                      }`}
                      aria-label={`Quả bóng ${c.name}`}
                    >
                      <svg viewBox="0 0 90 115" className="w-20 h-24 sm:w-24 sm:h-28" aria-hidden="true">
                        <path d="M45 78 Q38 96 48 112" stroke="#94A3B8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                        <ellipse
                          cx="45"
                          cy="42"
                          rx="32"
                          ry="36"
                          fill={c.hex}
                          stroke={c.id === 'white' ? '#CBD5E1' : 'rgba(0,0,0,0.08)'}
                          strokeWidth="3"
                        />
                        <ellipse cx="32" cy="28" rx="8" ry="13" fill="#FFFFFF" opacity="0.4" transform="rotate(-20 32 28)" />
                        <polygon points="45,77 38,85 52,85" fill={c.hex} />
                      </svg>
                    </button>
                  );
                }

                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleAnswer(c)}
                    className={`rounded-[1.75rem] p-5 border-4 flex flex-col items-center gap-3 cursor-pointer transition-all hover:scale-105 ${
                      solved && isTarget
                        ? 'bg-[#DCFCE7] border-[#22C55E]'
                        : 'bg-white border-slate-100 shadow-md'
                    }`}
                  >
                    <span
                      className="w-16 h-16 rounded-2xl border-2 border-slate-200/80 shadow-inner"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span className="font-display font-bold text-lg text-slate-700">{c.name}</span>
                  </button>
                );
              })}
            </div>

            {solved && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setupQuiz(tab)}
                  className="btn-3d-amber font-display font-bold text-xl px-8 py-3.5 rounded-full flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-5 h-5" />
                  <span>Chơi câu tiếp theo</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
