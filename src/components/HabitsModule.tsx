import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, RefreshCw, Volume2 } from 'lucide-react';
import { BoboHelper } from './BoboHelper';
import { LessonProgressBar } from './LessonProgressBar';
import { HABITS_DATA, HabitEntry } from '../data/curriculum';
import { ENCOURAGE_MESSAGES, TopicId } from '../lib/types';
import { playGentleRetry, playPop, playSuccess, playTap, speakVi } from '../lib/sound';

export function HabitsModule({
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
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [goodFirst, setGoodFirst] = useState(true);
  const [feedback, setFeedback] = useState<{ msg: string; mood: 'happy' | 'cheer' | 'encourage' }>({
    msg: HABITS_DATA[0].spoken,
    mood: 'happy',
  });

  const habit: HabitEntry = HABITS_DATA[idx];

  useEffect(() => {
    setSolved(false);
    setGoodFirst(Math.random() > 0.5);
    setFeedback({ msg: habit.spoken, mood: 'happy' });
    speakVi(habit.spoken, soundEnabled);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  const handleChoose = (isGood: boolean) => {
    if (solved) return;
    if (isGood) {
      setSolved(true);
      setFeedback({ msg: `Hoan hô Boo! ${habit.praise}`, mood: 'cheer' });
      playSuccess(soundEnabled);
      speakVi(`Hoan hô Boo! ${habit.praise}`, soundEnabled);
      onCelebrate();
      onEarnStar('habits', `Thực hành: ${habit.title}`, 'Rèn luyện thói quen tốt mỗi ngày', habit.id);
    } else {
      const msg = `${ENCOURAGE_MESSAGES[0]} Mình chọn việc tốt hơn giúp Boo khỏe ngoan nhé!`;
      setFeedback({ msg, mood: 'encourage' });
      playGentleRetry(soundEnabled);
      speakVi(msg, soundEnabled);
    }
  };

  const choices = goodFirst
    ? [
        { isGood: true, label: habit.goodChoice, emoji: habit.goodEmoji },
        { isGood: false, label: habit.badChoice, emoji: habit.badEmoji },
      ]
    : [
        { isGood: false, label: habit.badChoice, emoji: habit.badEmoji },
        { isGood: true, label: habit.goodChoice, emoji: habit.goodEmoji },
      ];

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
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#BE123C]">
          Boo Học Thói Quen Tốt
        </h1>
      </div>

      <LessonProgressBar
        label="Tiến độ thói quen ngoan của Boo"
        done={completedIds.length}
        total={HABITS_DATA.length}
        accentClass="from-rose-400 to-amber-400"
        bgClass="bg-[#FFF1F2] border-[#FECDD3]"
        textClass="text-rose-900"
      />

      <BoboHelper
        message={feedback.msg}
        mood={feedback.mood}
        onSpeak={() => speakVi(feedback.msg, soundEnabled)}
      />

      <div
        className="rounded-[2rem] border-4 border-white shadow-lg p-6 sm:p-10 space-y-8"
        style={{ backgroundColor: habit.bg }}
      >
        <div className="flex flex-col items-center text-center gap-2">
          <span className="text-7xl sm:text-8xl leading-none">{habit.emoji}</span>
          <h2 className="font-display font-extrabold text-3xl text-slate-800">{habit.title}</h2>
          <p className="font-semibold text-slate-600 text-base">{habit.timeHint}</p>
          <button
            type="button"
            onClick={() => speakVi(habit.spoken, soundEnabled)}
            className="btn-3d-white font-display font-bold text-sm px-5 py-2 rounded-full flex items-center gap-2 mt-2 cursor-pointer"
          >
            <Volume2 className="w-4 h-4 text-rose-500" />
            <span>Nghe lại tình huống</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
          {choices.map((c) => (
            <button
              key={c.label}
              type="button"
              onClick={() => {
                playPop(soundEnabled);
                handleChoose(c.isGood);
              }}
              className={`rounded-[2rem] p-6 border-4 flex flex-col items-center gap-3 cursor-pointer transition-transform hover:scale-105 ${
                solved && c.isGood
                  ? 'bg-[#DCFCE7] border-[#22C55E]'
                  : 'bg-white border-white shadow-md'
              }`}
            >
              <span className="text-7xl leading-none">{c.emoji}</span>
              <span className="font-display font-extrabold text-xl text-slate-800 text-center">
                {c.label}
              </span>
            </button>
          ))}
        </div>

        {solved && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setIdx((i) => (i + 1) % HABITS_DATA.length)}
              className="btn-3d-amber font-display font-bold text-xl px-8 py-3.5 rounded-full flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-5 h-5" />
              <span>Sang thói quen tiếp theo</span>
            </button>
          </div>
        )}
      </div>

      {/* Habit Picker Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {HABITS_DATA.map((h, i) => {
          const isDone = completedIds.includes(h.id);
          const isActive = i === idx;
          return (
            <button
              key={h.id}
              type="button"
              onClick={() => {
                playTap(soundEnabled);
                setIdx(i);
              }}
              className={`relative rounded-3xl p-4 bg-white border-4 flex flex-col items-center text-center gap-1.5 cursor-pointer transition-all ${
                isActive ? 'border-rose-400 scale-105 shadow-md' : 'border-slate-100 hover:scale-[1.02]'
              }`}
            >
              {isDone && (
                <CheckCircle2 className="w-5 h-5 text-emerald-500 absolute top-2.5 right-2.5" />
              )}
              <span className="text-4xl leading-none">{h.emoji}</span>
              <span className="font-display font-bold text-sm text-slate-700 leading-tight">
                {h.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
