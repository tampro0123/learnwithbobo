import React, { useEffect, useState } from 'react';
import { ArrowLeft, RefreshCw, Sparkles } from 'lucide-react';
import { CountingItemSvg, CountingKind } from './CartoonArt';
import { BoboHelper } from './BoboHelper';
import { LessonProgressBar } from './LessonProgressBar';
import { NUMBER_WORDS } from '../data/curriculum';
import { ENCOURAGE_MESSAGES, PRAISE_MESSAGES, TopicId } from '../lib/types';
import { playGentleRetry, playPop, playSuccess, playTap, speakVi } from '../lib/sound';

type MathMode = 'mixed' | 'add' | 'sub';

interface MathProblem {
  op: 'add' | 'sub';
  a: number;
  b: number;
  answer: number;
  kind: CountingKind;
  story: string;
  choices: number[];
}

const STORY_TEMPLATES: Array<{
  kind: CountingKind;
  addText: (a: number, b: number) => string;
  subText: (a: number, b: number) => string;
}> = [
  {
    kind: 'apple',
    addText: (a, b) => `Có ${a} quả táo, mẹ cho thêm ${b} quả nữa. Có tất cả bao nhiêu quả?`,
    subText: (a, b) => `Có ${a} quả táo, bé ăn mất ${b} quả. Còn lại bao nhiêu quả?`,
  },
  {
    kind: 'bunny',
    addText: (a, b) => `Có ${a} chú thỏ đang chơi, thêm ${b} chú thỏ chạy tới. Có tất cả bao nhiêu chú?`,
    subText: (a, b) => `Có ${a} chú thỏ, ${b} chú chạy về nhà. Còn lại bao nhiêu chú?`,
  },
  {
    kind: 'strawberry',
    addText: (a, b) => `Trên đĩa có ${a} quả dâu, đặt thêm ${b} quả nữa. Có tất cả bao nhiêu quả?`,
    subText: (a, b) => `Có ${a} quả dâu, Bobo ăn ${b} quả ngon quá. Còn lại bao nhiêu quả?`,
  },
  {
    kind: 'cat',
    addText: (a, b) => `Có ${a} bạn mèo, thêm ${b} bạn mèo tới chơi. Có tất cả bao nhiêu bạn mèo?`,
    subText: (a, b) => `Có ${a} bạn mèo, ${b} bạn đi ngủ rồi. Còn lại bao nhiêu bạn?`,
  },
  {
    kind: 'duck',
    addText: (a, b) => `Dưới hồ có ${a} chú vịt, thêm ${b} chú xuống bơi. Có tất cả bao nhiêu chú vịt?`,
    subText: (a, b) => `Có ${a} chú vịt, ${b} chú lên bờ đi dạo. Còn lại bao nhiêu chú?`,
  },
  {
    kind: 'cookie',
    addText: (a, b) => `Bé có ${a} chiếc bánh, bà tặng thêm ${b} chiếc nữa. Có tất cả bao nhiêu chiếc bánh?`,
    subText: (a, b) => `Có ${a} chiếc bánh, bé chia cho bạn ${b} chiếc. Còn lại bao nhiêu chiếc?`,
  },
];

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function createProblem(mode: MathMode): MathProblem {
  const op: 'add' | 'sub' = mode === 'mixed' ? (Math.random() > 0.5 ? 'add' : 'sub') : mode;
  const tpl = STORY_TEMPLATES[rand(0, STORY_TEMPLATES.length - 1)];

  let a = 2;
  let b = 1;
  let answer = 3;

  if (op === 'add') {
    a = rand(1, 5);
    b = rand(1, Math.min(5, 10 - a));
    answer = a + b;
  } else {
    a = rand(2, 8);
    b = rand(1, Math.min(4, a - 1));
    answer = a - b;
  }

  const set = new Set<number>([answer]);
  while (set.size < 4) {
    const candidate = Math.min(10, Math.max(0, answer + rand(-2, 3)));
    set.add(candidate);
  }
  const choices = Array.from(set).sort(() => Math.random() - 0.5);

  return {
    op,
    a,
    b,
    answer,
    kind: tpl.kind,
    story: op === 'add' ? tpl.addText(a, b) : tpl.subText(a, b),
    choices,
  };
}

export function MathModule({
  soundEnabled,
  completedCount,
  onBack,
  onEarnStar,
  onCelebrate,
}: {
  soundEnabled: boolean;
  completedCount: number;
  onBack: () => void;
  onEarnStar: (topic: TopicId, activity: string, skill: string, itemKey?: string) => void;
  onCelebrate: () => void;
}) {
  const [mode, setMode] = useState<MathMode>('mixed');
  const [problem, setProblem] = useState<MathProblem>(() => createProblem('mixed'));
  const [solved, setSolved] = useState(false);
  const [animStep, setAnimStep] = useState(1);
  const [feedback, setFeedback] = useState<{ msg: string; mood: 'happy' | 'cheer' | 'encourage' }>({
    msg: problem.story,
    mood: 'happy',
  });

  const nextRound = (nextMode = mode) => {
    const p = createProblem(nextMode);
    setProblem(p);
    setSolved(false);
    setAnimStep(0);
    setFeedback({ msg: p.story, mood: 'happy' });
    window.setTimeout(() => setAnimStep(1), 280);
    speakVi(p.story, soundEnabled);
  };

  useEffect(() => {
    speakVi(problem.story, soundEnabled);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleModeChange = (m: MathMode) => {
    playTap(soundEnabled);
    setMode(m);
    nextRound(m);
  };

  const replayAnimation = () => {
    playPop(soundEnabled);
    setAnimStep(0);
    window.setTimeout(() => setAnimStep(1), 320);
    speakVi(problem.story, soundEnabled);
  };

  const handleAnswer = (val: number) => {
    if (solved) return;
    if (val === problem.answer) {
      setSolved(true);
      const praise = PRAISE_MESSAGES[rand(0, PRAISE_MESSAGES.length - 1)];
      const eqText =
        problem.op === 'add'
          ? `${problem.a} cộng ${problem.b} bằng ${problem.answer}`
          : `${problem.a} trừ ${problem.b} bằng ${problem.answer}`;
      setFeedback({ msg: `${praise} ${eqText}!`, mood: 'cheer' });
      playSuccess(soundEnabled);
      speakVi(`${praise} ${NUMBER_WORDS[problem.a]} ${problem.op === 'add' ? 'cộng' : 'trừ'} ${NUMBER_WORDS[problem.b]} bằng ${NUMBER_WORDS[problem.answer]}!`, soundEnabled);
      onCelebrate();
      onEarnStar(
        'math',
        `${problem.a} ${problem.op === 'add' ? '+' : '−'} ${problem.b} = ${problem.answer}`,
        problem.op === 'add' ? 'Phép cộng trong phạm vi 10' : 'Phép trừ trong phạm vi 10',
      );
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
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#C2410C]">
          Boo Học Cộng Trừ
        </h1>
      </div>

      <LessonProgressBar
        label="Tiến độ thử thách toán học"
        done={completedCount}
        total={10}
        accentClass="from-orange-400 to-amber-400"
        bgClass="bg-[#FFF0E2] border-[#FFD5B0]"
        textClass="text-orange-900"
      />

      {/* Mode Switch */}
      <div className="flex flex-wrap items-center gap-2 bg-[#FFF0E2] p-2 rounded-[1.6rem] border-2 border-[#FFD5B0]">
        {[
          { id: 'mixed' as MathMode, label: 'Cộng & Trừ' },
          { id: 'add' as MathMode, label: 'Phép cộng (+)' },
          { id: 'sub' as MathMode, label: 'Phép trừ (−)' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleModeChange(item.id)}
            className={`font-display font-bold text-base px-5 py-2.5 rounded-full cursor-pointer whitespace-nowrap ${
              mode === item.id ? 'btn-3d-peach' : 'text-orange-900/75 hover:bg-white/70'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <BoboHelper
        message={feedback.msg}
        mood={feedback.mood}
        onSpeak={() => speakVi(feedback.msg, soundEnabled)}
      />

      <div className="bg-white rounded-[2rem] border-4 border-[#FFD5B0] shadow-lg p-6 sm:p-10 space-y-8">
        {/* Visual Story Stage */}
        {problem.op === 'add' ? (
          <div className="flex flex-col md:flex-row items-center justify-center gap-5 sm:gap-7 py-6 px-4 rounded-[1.75rem] bg-[#FFF7ED]">
            <div className="flex flex-wrap items-center justify-center gap-2 bg-white rounded-3xl p-4 shadow-sm max-w-[260px]">
              {Array.from({ length: problem.a }, (_, i) => (
                <CountingItemSvg key={`a-${i}`} kind={problem.kind} className="w-14 h-14 sm:w-16 sm:h-16" />
              ))}
            </div>

            <div className="w-14 h-14 rounded-2xl bg-[#FB923C] text-white font-display font-extrabold text-4xl flex items-center justify-center shadow">
              +
            </div>

            <div
              className={`flex flex-wrap items-center justify-center gap-2 bg-[#FEF9C3] border-2 border-[#FDE047] rounded-3xl p-4 shadow-sm max-w-[260px] transition-all duration-500 ${
                animStep === 1 ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-75 -translate-y-4'
              }`}
            >
              {Array.from({ length: problem.b }, (_, i) => (
                <CountingItemSvg key={`b-${i}`} kind={problem.kind} className="w-14 h-14 sm:w-16 sm:h-16" />
              ))}
            </div>

            <span className="font-display font-extrabold text-5xl text-slate-300">=</span>

            <div
              className={`w-24 h-24 rounded-3xl border-4 flex items-center justify-center font-display font-extrabold text-5xl tabular-nums ${
                solved
                  ? 'bg-[#DCFCE7] border-[#22C55E] text-emerald-700 animate-pop-in'
                  : 'bg-white border-dashed border-orange-300 text-orange-300'
              }`}
            >
              {solved ? problem.answer : '?'}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-5 py-6 px-4 rounded-[1.75rem] bg-[#FFF7ED]">
            <div className="flex flex-wrap items-center justify-center gap-3 max-w-2xl">
              {Array.from({ length: problem.a }, (_, i) => {
                const isLeaving = i >= problem.a - problem.b;
                return (
                  <div
                    key={`sub-${i}`}
                    className={`relative p-2 rounded-2xl transition-all duration-500 ${
                      isLeaving && animStep === 1
                        ? 'opacity-30 scale-75 translate-x-2 border-2 border-dashed border-rose-300 bg-rose-50'
                        : 'bg-white shadow-sm'
                    }`}
                  >
                    <CountingItemSvg kind={problem.kind} className="w-14 h-14 sm:w-16 sm:h-16" />
                    {isLeaving && animStep === 1 && (
                      <span className="absolute inset-0 flex items-center justify-center text-rose-500 font-display font-extrabold text-3xl">
                        ×
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-4 font-display font-extrabold text-3xl sm:text-4xl text-slate-700 tabular-nums">
              <span>{problem.a}</span>
              <span className="text-rose-500">−</span>
              <span className="text-rose-500">{problem.b}</span>
              <span>=</span>
              <span
                className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl border-4 ${
                  solved
                    ? 'bg-[#DCFCE7] border-[#22C55E] text-emerald-700'
                    : 'bg-white border-dashed border-orange-300 text-orange-400'
                }`}
              >
                {solved ? problem.answer : '?'}
              </span>
            </div>
          </div>
        )}

        <div className="flex justify-center">
          <button
            type="button"
            onClick={replayAnimation}
            className="btn-3d-white font-display font-bold text-base px-5 py-2.5 rounded-full flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Xem lại phép tính</span>
          </button>
        </div>

        {/* Big Answer Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
          {problem.choices.map((choice) => (
            <button
              key={choice}
              type="button"
              onClick={() => handleAnswer(choice)}
              className={`h-22 rounded-[1.6rem] font-display font-extrabold text-4xl sm:text-5xl tabular-nums cursor-pointer ${
                solved && choice === problem.answer ? 'btn-3d-mint' : 'btn-3d-white text-[#C2410C]'
              }`}
            >
              {choice}
            </button>
          ))}
        </div>

        {solved && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => nextRound(mode)}
              className="btn-3d-amber font-display font-bold text-xl px-8 py-3.5 rounded-full flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-5 h-5" />
              <span>Câu toán tiếp theo</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
