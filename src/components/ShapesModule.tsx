import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, RefreshCw, Volume2 } from 'lucide-react';
import { BoboHelper } from './BoboHelper';
import { LessonProgressBar } from './LessonProgressBar';
import { SHAPES_DATA, ShapeEntry } from '../data/curriculum';
import { ENCOURAGE_MESSAGES, PRAISE_MESSAGES, TopicId } from '../lib/types';
import { playGentleRetry, playPop, playSuccess, playTap, speakVi } from '../lib/sound';

type ShapesTab = 'learn' | 'find' | 'matchObject';

function ShapeSvg({ id, color, className = 'w-28 h-28' }: { id: string; color: string; className?: string }) {
  switch (id) {
    case 'circle':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="48" fill={color} stroke="rgba(0,0,0,0.1)" strokeWidth="4" />
        </svg>
      );
    case 'square':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect x="16" y="16" width="88" height="88" rx="14" fill={color} stroke="rgba(0,0,0,0.1)" strokeWidth="4" />
        </svg>
      );
    case 'triangle':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <polygon points="60,14 108,102 12,102" fill={color} stroke="rgba(0,0,0,0.1)" strokeWidth="4" strokeLinejoin="round" />
        </svg>
      );
    case 'rectangle':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect x="10" y="30" width="100" height="60" rx="12" fill={color} stroke="rgba(0,0,0,0.1)" strokeWidth="4" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <path d="M60 12 L74 42 L108 46 L82 69 L89 102 L60 85 L31 102 L38 69 L12 46 L46 42 Z" fill={color} stroke="rgba(0,0,0,0.1)" strokeWidth="4" strokeLinejoin="round" />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <path d="M60 104 C20 76 10 48 26 30 C40 16 56 26 60 36 C64 26 80 16 94 30 C110 48 100 76 60 104 Z" fill={color} stroke="rgba(0,0,0,0.1)" strokeWidth="4" strokeLinejoin="round" />
        </svg>
      );
    case 'oval':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <ellipse cx="60" cy="60" rx="38" ry="50" fill={color} stroke="rgba(0,0,0,0.1)" strokeWidth="4" />
        </svg>
      );
    case 'diamond':
    default:
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <polygon points="60,10 104,60 60,110 16,60" fill={color} stroke="rgba(0,0,0,0.1)" strokeWidth="4" strokeLinejoin="round" />
        </svg>
      );
  }
}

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

export function ShapesModule({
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
  const [tab, setTab] = useState<ShapesTab>('learn');
  const [selected, setSelected] = useState<ShapeEntry>(SHAPES_DATA[0]);

  const [target, setTarget] = useState<ShapeEntry>(SHAPES_DATA[0]);
  const [options, setOptions] = useState<ShapeEntry[]>(() => SHAPES_DATA.slice(0, 4));
  const [solved, setSolved] = useState(false);
  const [feedback, setFeedback] = useState<{ msg: string; mood: 'happy' | 'cheer' | 'encourage' }>({
    msg: 'Boo chạm vào từng hình khối để khám phá nhé!',
    mood: 'happy',
  });

  const setupQuiz = (mode: ShapesTab) => {
    const picked = SHAPES_DATA[rand(0, SHAPES_DATA.length - 1)];
    const others = shuffle(SHAPES_DATA.filter((s) => s.id !== picked.id)).slice(0, 3);
    setTarget(picked);
    setOptions(shuffle([picked, ...others]));
    setSolved(false);

    if (mode === 'find') {
      const msg = `Boo hãy tìm ${picked.name.toLowerCase()} nhé!`;
      setFeedback({ msg, mood: 'happy' });
      speakVi(msg, soundEnabled);
    } else if (mode === 'matchObject') {
      const msg = `${picked.exampleLabel} có dạng hình gì vậy Boo?`;
      setFeedback({ msg, mood: 'happy' });
      speakVi(msg, soundEnabled);
    }
  };

  useEffect(() => {
    if (tab !== 'learn') setupQuiz(tab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const handleLearnSelect = (shape: ShapeEntry) => {
    setSelected(shape);
    playPop(soundEnabled);
    speakVi(shape.spoken, soundEnabled);
  };

  const handleAnswer = (picked: ShapeEntry) => {
    if (solved) return;
    if (picked.id === target.id) {
      setSolved(true);
      const praise = PRAISE_MESSAGES[rand(0, PRAISE_MESSAGES.length - 1)];
      setFeedback({ msg: `${praise} Đúng là ${target.name.toLowerCase()}!`, mood: 'cheer' });
      playSuccess(soundEnabled);
      speakVi(`${praise} ${target.name}!`, soundEnabled);
      onCelebrate();
      onEarnStar('shapes', `Nhận biết ${target.name}`, 'Nhận biết hình khối cơ bản', target.id);
    } else {
      const msg = `${ENCOURAGE_MESSAGES[0]} ${target.hint}`;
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
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1D4ED8]">
          Boo Nhận Biết Hình Khối
        </h1>
      </div>

      <LessonProgressBar
        label="Tiến độ học hình khối"
        done={completedIds.length}
        total={SHAPES_DATA.length}
        accentClass="from-sky-400 to-indigo-400"
        bgClass="bg-[#EFF6FF] border-[#BFDBFE]"
        textClass="text-blue-900"
      />

      <div className="flex flex-wrap items-center gap-2 bg-[#EFF6FF] p-2 rounded-[1.6rem] border-2 border-[#BFDBFE]">
        {[
          { id: 'learn' as ShapesTab, label: 'Học 8 hình khối' },
          { id: 'find' as ShapesTab, label: 'Tìm hình khối' },
          { id: 'matchObject' as ShapesTab, label: 'Đồ vật hình gì?' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              playTap(soundEnabled);
              setTab(item.id);
            }}
            className={`font-display font-bold text-base px-5 py-2.5 rounded-full cursor-pointer whitespace-nowrap ${
              tab === item.id ? 'btn-3d-sky' : 'text-blue-900/75 hover:bg-white/70'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'learn' && (
        <div className="space-y-6">
          <div
            className="rounded-[2rem] border-4 border-white shadow-lg p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            style={{ backgroundColor: selected.bg }}
          >
            <div className="md:col-span-6 flex flex-col items-center gap-4 text-center">
              <button
                type="button"
                onClick={() => handleLearnSelect(selected)}
                className="hover:scale-110 active:scale-95 transition-transform cursor-pointer"
              >
                <ShapeSvg id={selected.id} color={selected.color} className="w-40 h-40 sm:w-48 sm:h-48" />
              </button>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-800">
                {selected.name}
              </h2>
              <p className="font-semibold text-slate-600 text-base sm:text-lg">{selected.hint}</p>
            </div>

            <div className="md:col-span-6 bg-white/90 rounded-[2rem] p-6 sm:p-8 shadow-sm flex flex-col items-center text-center gap-4">
              <span className="text-7xl sm:text-8xl leading-none">{selected.exampleEmoji}</span>
              <p className="font-display font-extrabold text-2xl text-slate-800">
                Ví dụ: {selected.exampleLabel}
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => speakVi(selected.spoken, soundEnabled)}
                  className="btn-3d-sky font-display font-bold text-base px-6 py-3 rounded-full flex items-center gap-2 cursor-pointer"
                >
                  <Volume2 className="w-5 h-5" />
                  <span>Nghe đọc</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onEarnStar('shapes', `Học ${selected.name}`, 'Nhận biết hình khối cơ bản', selected.id);
                    onCelebrate();
                    playSuccess(soundEnabled);
                    const nextIdx = (SHAPES_DATA.findIndex((s) => s.id === selected.id) + 1) % SHAPES_DATA.length;
                    handleLearnSelect(SHAPES_DATA[nextIdx]);
                  }}
                  className="btn-3d-amber font-display font-bold text-base px-6 py-3 rounded-full cursor-pointer"
                >
                  Học xong hình này!
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {SHAPES_DATA.map((shape) => {
              const isDone = completedIds.includes(shape.id);
              const isActive = shape.id === selected.id;
              return (
                <button
                  key={shape.id}
                  type="button"
                  onClick={() => handleLearnSelect(shape)}
                  className={`relative rounded-3xl p-4 bg-white border-4 flex flex-col items-center gap-2 cursor-pointer transition-all ${
                    isActive ? 'border-sky-400 scale-105 shadow-md' : 'border-slate-100 hover:scale-[1.03]'
                  }`}
                >
                  {isDone && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 absolute top-2.5 right-2.5" />
                  )}
                  <ShapeSvg id={shape.id} color={shape.color} className="w-14 h-14" />
                  <span className="font-display font-bold text-sm sm:text-base text-slate-700">
                    {shape.name}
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
          <div className="bg-white rounded-[2rem] border-4 border-[#BFDBFE] shadow-lg p-6 sm:p-10 space-y-8">
            {tab === 'find' ? (
              <div className="text-center">
                <p className="font-display font-extrabold text-3xl sm:text-4xl text-blue-700">
                  {target.name}
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 py-4 rounded-[1.75rem]" style={{ backgroundColor: target.bg }}>
                <span className="text-8xl leading-none">{target.exampleEmoji}</span>
                <p className="font-display font-extrabold text-2xl text-slate-800">{target.exampleLabel}</p>
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {options.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleAnswer(s)}
                  className={`rounded-[1.75rem] p-5 border-4 flex flex-col items-center gap-2 cursor-pointer transition-transform hover:scale-105 ${
                    solved && s.id === target.id
                      ? 'bg-[#DCFCE7] border-[#22C55E]'
                      : 'bg-[#FFFDF7] border-slate-100 shadow-md'
                  }`}
                >
                  <ShapeSvg id={s.id} color={s.color} className="w-20 h-20" />
                  <span className="font-display font-bold text-base text-slate-700">{s.name}</span>
                </button>
              ))}
            </div>

            {solved && (
              <div className="flex justify-center">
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
