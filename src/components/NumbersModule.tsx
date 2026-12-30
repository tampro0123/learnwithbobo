import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, ChevronLeft, ChevronRight, RefreshCw, Volume2 } from 'lucide-react';
import { CountingItemSvg } from './CartoonArt';
import { BoboHelper } from './BoboHelper';
import { LessonProgressBar } from './LessonProgressBar';
import { NUMBER_THEMES, NUMBER_WORDS } from '../data/curriculum';
import { ENCOURAGE_MESSAGES, PRAISE_MESSAGES, TopicId } from '../lib/types';
import { playGentleRetry, playPop, playSuccess, playTap, speakVi } from '../lib/sound';

type NumbersTab = 'learn' | 'count' | 'match' | 'missing' | 'order';

interface NumbersModuleProps {
  soundEnabled: boolean;
  completedIds: string[];
  onBack: () => void;
  onEarnStar: (topic: TopicId, activity: string, skill: string, itemKey?: string) => void;
  onCelebrate: () => void;
}

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeChoices(correct: number, min = 1, max = 12): number[] {
  const set = new Set<number>([correct]);
  while (set.size < 4) {
    const offset = randomInt(-3, 3);
    const candidate = Math.min(max, Math.max(min, correct + offset));
    set.add(candidate);
  }
  return shuffle(Array.from(set));
}

export function NumbersModule({
  soundEnabled,
  completedIds,
  onBack,
  onEarnStar,
  onCelebrate,
}: NumbersModuleProps) {
  const [tab, setTab] = useState<NumbersTab>('learn');

  // Learn 1–20 state
  const [currentNum, setCurrentNum] = useState(1);
  const [countedIndices, setCountedIndices] = useState<number[]>([]);

  // Count game state
  const [countTarget, setCountTarget] = useState(3);
  const [countThemeIdx, setCountThemeIdx] = useState(0);
  const [countChoices, setCountChoices] = useState<number[]>([2, 3, 4, 5]);
  const [countTapped, setCountTapped] = useState<number[]>([]);
  const [countFeedback, setCountFeedback] = useState<{ msg: string; mood: 'happy' | 'cheer' | 'encourage' }>({
    msg: 'Bé hãy đếm xem có bao nhiêu hình nhé!',
    mood: 'happy',
  });
  const [countSolved, setCountSolved] = useState(false);

  // Match number (drag OR tap) state
  const [matchTarget, setMatchTarget] = useState(4);
  const [matchThemeIdx, setMatchThemeIdx] = useState(1);
  const [matchChoices, setMatchChoices] = useState<number[]>([2, 4, 5, 6]);
  const [matchPlaced, setMatchPlaced] = useState<number | null>(null);
  const [matchFeedback, setMatchFeedback] = useState<{ msg: string; mood: 'happy' | 'cheer' | 'encourage' }>({
    msg: 'Kéo hoặc chạm số đúng để bỏ vào ô vuông nhé!',
    mood: 'happy',
  });

  // Missing number state
  const [missingSeq, setMissingSeq] = useState<number[]>([1, 2, 3, 4]);
  const [missingIdx, setMissingIdx] = useState(2);
  const [missingChoices, setMissingChoices] = useState<number[]>([2, 3, 4, 5]);
  const [missingSolved, setMissingSolved] = useState(false);
  const [missingFeedback, setMissingFeedback] = useState<{ msg: string; mood: 'happy' | 'cheer' | 'encourage' }>({
    msg: 'Số nào đang trốn mất rồi? Bé tìm giúp Bobo nhé!',
    mood: 'happy',
  });

  // Order smallest to largest state
  const [orderSource, setOrderSource] = useState<number[]>([5, 2, 7, 4]);
  const [orderPicked, setOrderPicked] = useState<number[]>([]);
  const [orderSolved, setOrderSolved] = useState(false);
  const [orderFeedback, setOrderFeedback] = useState<{ msg: string; mood: 'happy' | 'cheer' | 'encourage' }>({
    msg: 'Chạm các số theo thứ tự từ bé đến lớn nhé!',
    mood: 'happy',
  });

  const generateCountRound = () => {
    const n = randomInt(1, 10);
    const theme = randomInt(0, NUMBER_THEMES.length - 1);
    setCountTarget(n);
    setCountThemeIdx(theme);
    setCountChoices(makeChoices(n, 1, 10));
    setCountTapped([]);
    setCountSolved(false);
    const msg = `Bé hãy đếm xem có bao nhiêu ${NUMBER_THEMES[theme].name} nhé!`;
    setCountFeedback({ msg, mood: 'happy' });
    speakVi(msg, soundEnabled);
  };

  const generateMatchRound = () => {
    const n = randomInt(1, 9);
    const theme = randomInt(0, NUMBER_THEMES.length - 1);
    setMatchTarget(n);
    setMatchThemeIdx(theme);
    setMatchChoices(makeChoices(n, 1, 10));
    setMatchPlaced(null);
    const msg = `Kéo hoặc chạm số đúng vào nhóm ${NUMBER_THEMES[theme].name} nhé!`;
    setMatchFeedback({ msg, mood: 'happy' });
    speakVi(msg, soundEnabled);
  };

  const generateMissingRound = () => {
    const start = randomInt(1, 16);
    const seq = [start, start + 1, start + 2, start + 3];
    const idx = randomInt(1, 3);
    setMissingSeq(seq);
    setMissingIdx(idx);
    setMissingChoices(makeChoices(seq[idx], 1, 20));
    setMissingSolved(false);
    const msg = 'Số nào còn thiếu ở dấu hỏi chấm? Bé chọn nhé!';
    setMissingFeedback({ msg, mood: 'happy' });
    speakVi(msg, soundEnabled);
  };

  const generateOrderRound = () => {
    const set = new Set<number>();
    const max = randomInt(8, 15);
    while (set.size < 4) {
      set.add(randomInt(1, max));
    }
    setOrderSource(shuffle(Array.from(set)));
    setOrderPicked([]);
    setOrderSolved(false);
    const msg = 'Bé hãy chạm các số theo thứ tự từ bé đến lớn nhé!';
    setOrderFeedback({ msg, mood: 'happy' });
    speakVi(msg, soundEnabled);
  };

  useEffect(() => {
    if (tab === 'learn') {
      setCountedIndices([]);
    } else if (tab === 'count') {
      generateCountRound();
    } else if (tab === 'match') {
      generateMatchRound();
    } else if (tab === 'missing') {
      generateMissingRound();
    } else if (tab === 'order') {
      generateOrderRound();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const currentTheme = NUMBER_THEMES[(currentNum - 1) % NUMBER_THEMES.length];

  const handleSelectLearnNumber = (n: number) => {
    setCurrentNum(n);
    setCountedIndices([]);
    playPop(soundEnabled);
    speakVi(`Số ${NUMBER_WORDS[n]}`, soundEnabled);
  };

  const handleTapLearnObject = (idx: number) => {
    playPop(soundEnabled);
    if (!countedIndices.includes(idx)) {
      const next = [...countedIndices, idx];
      setCountedIndices(next);
      speakVi(NUMBER_WORDS[next.length] || String(next.length), soundEnabled);
    } else {
      speakVi(NUMBER_WORDS[countedIndices.indexOf(idx) + 1] || '', soundEnabled);
    }
  };

  const handleCountAnswer = (choice: number) => {
    if (countSolved) return;
    if (choice === countTarget) {
      const msg = PRAISE_MESSAGES[randomInt(0, PRAISE_MESSAGES.length - 1)];
      setCountSolved(true);
      setCountFeedback({ msg: `${msg} Có ${countTarget} ${NUMBER_THEMES[countThemeIdx].name}!`, mood: 'cheer' });
      playSuccess(soundEnabled);
      speakVi(`Đúng rồi! Có ${NUMBER_WORDS[countTarget]} ${NUMBER_THEMES[countThemeIdx].name}!`, soundEnabled);
      onCelebrate();
      onEarnStar('numbers', `Đếm đúng ${countTarget} ${NUMBER_THEMES[countThemeIdx].name}`, 'Đếm số lượng 1–10', `num-${countTarget}`);
    } else {
      const msg = ENCOURAGE_MESSAGES[randomInt(0, ENCOURAGE_MESSAGES.length - 1)];
      setCountFeedback({ msg, mood: 'encourage' });
      playGentleRetry(soundEnabled);
      speakVi(msg, soundEnabled);
    }
  };

  const handleMatchAttempt = (num: number) => {
    if (matchPlaced !== null) return;
    if (num === matchTarget) {
      setMatchPlaced(num);
      const msg = PRAISE_MESSAGES[randomInt(0, PRAISE_MESSAGES.length - 1)];
      setMatchFeedback({ msg, mood: 'cheer' });
      playSuccess(soundEnabled);
      speakVi(`Giỏi quá! Số ${NUMBER_WORDS[num]}!`, soundEnabled);
      onCelebrate();
      onEarnStar('numbers', `Ghép đúng số ${num}`, 'Ghép số với số lượng', `num-${num}`);
    } else {
      const msg = ENCOURAGE_MESSAGES[randomInt(0, ENCOURAGE_MESSAGES.length - 1)];
      setMatchFeedback({ msg, mood: 'encourage' });
      playGentleRetry(soundEnabled);
      speakVi(msg, soundEnabled);
    }
  };

  const handleMissingAnswer = (choice: number) => {
    if (missingSolved) return;
    const expected = missingSeq[missingIdx];
    if (choice === expected) {
      setMissingSolved(true);
      const msg = `Tuyệt vời! Số còn thiếu là số ${expected}!`;
      setMissingFeedback({ msg, mood: 'cheer' });
      playSuccess(soundEnabled);
      speakVi(`Đúng rồi! Số ${NUMBER_WORDS[expected]}!`, soundEnabled);
      onCelebrate();
      onEarnStar('numbers', `Tìm số còn thiếu: ${expected}`, 'Nhận biết thứ tự dãy số', `num-${expected}`);
    } else {
      const msg = ENCOURAGE_MESSAGES[randomInt(0, ENCOURAGE_MESSAGES.length - 1)];
      setMissingFeedback({ msg, mood: 'encourage' });
      playGentleRetry(soundEnabled);
      speakVi(msg, soundEnabled);
    }
  };

  const handleOrderPick = (num: number) => {
    if (orderSolved || orderPicked.includes(num)) return;
    const sorted = [...orderSource].sort((a, b) => a - b);
    const expected = sorted[orderPicked.length];
    if (num === expected) {
      const next = [...orderPicked, num];
      setOrderPicked(next);
      playPop(soundEnabled);
      speakVi(NUMBER_WORDS[num] || String(num), soundEnabled);
      if (next.length === orderSource.length) {
        setOrderSolved(true);
        const msg = 'Xuất sắc! Bé đã xếp đúng từ bé đến lớn rồi!';
        setOrderFeedback({ msg, mood: 'cheer' });
        playSuccess(soundEnabled);
        speakVi(msg, soundEnabled);
        onCelebrate();
        onEarnStar('numbers', 'Xếp số từ bé đến lớn', 'So sánh và sắp xếp số');
      }
    } else {
      const msg = 'Mình chọn số bé nhất còn lại trước nhé!';
      setOrderFeedback({ msg, mood: 'encourage' });
      playGentleRetry(soundEnabled);
      speakVi(msg, soundEnabled);
    }
  };

  const tabs: Array<{ id: NumbersTab; label: string }> = [
    { id: 'learn', label: 'Học số 1–20' },
    { id: 'count', label: 'Đếm đồ vật' },
    { id: 'match', label: 'Ghép số' },
    { id: 'missing', label: 'Số còn thiếu' },
    { id: 'order', label: 'Xếp thứ tự' },
  ];

  return (
    <div className="space-y-6 pb-16 animate-pop-in">
      {/* Header row */}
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

        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0369A1]">
          Boo Học Đếm Số
        </h1>
      </div>

      <LessonProgressBar
        label="Tiến độ học số 1–20"
        done={completedIds.length}
        total={20}
        accentClass="from-sky-400 to-cyan-400"
        bgClass="bg-[#E6F5FF] border-[#B8E2FF]"
        textClass="text-sky-900"
      />

      {/* Interactive Game Mode Tabs */}
      <div className="flex flex-wrap items-center gap-2 bg-[#E6F5FF] p-2 rounded-[1.6rem] border-2 border-[#B8E2FF]">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              playTap(soundEnabled);
              setTab(t.id);
            }}
            className={`font-display font-bold text-sm sm:text-base px-4 sm:px-5 py-2.5 rounded-full cursor-pointer whitespace-nowrap transition-all ${
              tab === t.id
                ? 'btn-3d-sky'
                : 'text-sky-900/75 hover:bg-white/70'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: LEARN 1–20 */}
      {tab === 'learn' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Big Number Card */}
            <div className="lg:col-span-5 bg-white rounded-[2rem] border-4 border-[#B8E2FF] shadow-lg p-6 sm:p-8 flex flex-col items-center justify-between text-center gap-5">
              <div className="flex items-center justify-between w-full">
                <button
                  type="button"
                  onClick={() => handleSelectLearnNumber(currentNum > 1 ? currentNum - 1 : 20)}
                  className="btn-3d-white w-12 h-12 rounded-2xl flex items-center justify-center cursor-pointer"
                  aria-label="Số trước"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <span className="font-display font-bold text-slate-500 text-lg">
                  Số {currentNum} / 20
                </span>
                <button
                  type="button"
                  onClick={() => handleSelectLearnNumber(currentNum < 20 ? currentNum + 1 : 1)}
                  className="btn-3d-white w-12 h-12 rounded-2xl flex items-center justify-center cursor-pointer"
                  aria-label="Số tiếp theo"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleSelectLearnNumber(currentNum)}
                className="font-display font-extrabold text-[6.5rem] sm:text-[8.5rem] leading-none text-[#0284C7] hover:scale-105 active:scale-95 transition-transform cursor-pointer select-none tabular-nums"
                aria-label={`Nghe đọc số ${currentNum}`}
              >
                {currentNum}
              </button>

              <div className="space-y-3">
                <p className="font-display font-extrabold text-3xl text-slate-700">
                  {NUMBER_WORDS[currentNum]}
                </p>
                <p className="font-semibold text-slate-500 text-base">
                  {currentNum} {currentTheme.name}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  playPop(soundEnabled);
                  speakVi(`Số ${NUMBER_WORDS[currentNum]}. Có ${NUMBER_WORDS[currentNum]} ${currentTheme.name}`, soundEnabled);
                }}
                className="btn-3d-amber font-display font-bold text-lg px-7 py-3.5 rounded-full flex items-center gap-2 cursor-pointer"
              >
                <Volume2 className="w-5 h-5" />
                <span>Nghe lại số {currentNum}</span>
              </button>
            </div>

            {/* Visual Objects to Tap & Count */}
            <div
              className="lg:col-span-7 rounded-[2rem] border-4 border-white shadow-lg p-6 sm:p-8 flex flex-col justify-between gap-6"
              style={{ backgroundColor: currentTheme.color }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-700">
                  Chạm từng {currentTheme.name} để đếm nhé!
                </h2>
                <span className="font-display font-extrabold text-lg text-sky-700 tabular-nums">
                  Đã đếm: {countedIndices.length}/{currentNum}
                </span>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 sm:gap-4 place-items-center py-2">
                {Array.from({ length: currentNum }, (_, idx) => {
                  const orderIdx = countedIndices.indexOf(idx);
                  const isCounted = orderIdx >= 0;
                  return (
                    <button
                      key={`${currentNum}-${idx}`}
                      type="button"
                      onClick={() => handleTapLearnObject(idx)}
                      className={`relative p-2 rounded-2xl transition-all cursor-pointer ${
                        isCounted
                          ? 'bg-white shadow-md scale-105 ring-4 ring-sky-400'
                          : 'bg-white/65 hover:bg-white hover:scale-105'
                      }`}
                      aria-label={`Đếm ${currentTheme.name} thứ ${idx + 1}`}
                    >
                      <CountingItemSvg kind={currentTheme.kind} className="w-12 h-12 sm:w-14 sm:h-14" />
                      {isCounted && (
                        <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-sky-500 text-white font-display font-extrabold text-sm flex items-center justify-center shadow">
                          {orderIdx + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-center sm:justify-end">
                <button
                  type="button"
                  onClick={() => {
                    onEarnStar('numbers', `Học số ${currentNum}`, 'Nhận biết số 1–20', `num-${currentNum}`);
                    onCelebrate();
                    playSuccess(soundEnabled);
                    speakVi(`Giỏi lắm! Boo đã học xong số ${NUMBER_WORDS[currentNum]}!`, soundEnabled);
                    handleSelectLearnNumber(currentNum < 20 ? currentNum + 1 : 1);
                  }}
                  className="btn-3d-mint font-display font-bold text-lg px-7 py-3 rounded-full cursor-pointer"
                >
                  Học xong, sang số tiếp theo!
                </button>
              </div>
            </div>
          </div>

          {/* Quick Picker 1–20 */}
          <div className="bg-white rounded-[2rem] border-2 border-slate-100 shadow-sm p-5">
            <p className="font-display font-bold text-slate-600 mb-3 text-base">
              Chọn nhanh một số từ 1 đến 20:
            </p>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2.5">
              {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => {
                const isDone = completedIds.includes(`num-${n}`);
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => handleSelectLearnNumber(n)}
                    className={`relative h-12 sm:h-14 rounded-2xl font-display font-extrabold text-xl cursor-pointer tabular-nums transition-all ${
                      currentNum === n ? 'btn-3d-sky' : 'btn-3d-white text-slate-700'
                    }`}
                  >
                    {n}
                    {isDone && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 absolute -top-1.5 -right-1.5 bg-white rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: COUNT ANIMALS / OBJECTS */}
      {tab === 'count' && (
        <div className="space-y-6">
          <BoboHelper
            message={countFeedback.msg}
            mood={countFeedback.mood}
            onSpeak={() => speakVi(countFeedback.msg, soundEnabled)}
          />

          <div className="bg-white rounded-[2rem] border-4 border-[#B8E2FF] shadow-lg p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-center gap-4 min-h-[140px] py-4 rounded-[1.5rem] bg-[#F0F9FF] px-4">
              {Array.from({ length: countTarget }, (_, idx) => {
                const tapped = countTapped.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      playPop(soundEnabled);
                      if (!countTapped.includes(idx)) {
                        const next = [...countTapped, idx];
                        setCountTapped(next);
                        speakVi(NUMBER_WORDS[next.length] || String(next.length), soundEnabled);
                      }
                    }}
                    className={`relative p-2.5 rounded-2xl cursor-pointer transition-transform ${
                      tapped ? 'bg-white shadow ring-4 ring-amber-400 scale-105' : 'hover:scale-105'
                    }`}
                  >
                    <CountingItemSvg
                      kind={NUMBER_THEMES[countThemeIdx].kind}
                      className="w-16 h-16 sm:w-20 sm:h-20"
                    />
                    {tapped && (
                      <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-amber-400 text-amber-950 font-display font-extrabold text-sm flex items-center justify-center">
                        {countTapped.indexOf(idx) + 1}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {countChoices.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => handleCountAnswer(c)}
                  className={`h-20 rounded-[1.5rem] font-display font-extrabold text-4xl cursor-pointer tabular-nums ${
                    countSolved && c === countTarget ? 'btn-3d-mint' : 'btn-3d-white text-[#0369A1]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {countSolved && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={generateCountRound}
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

      {/* TAB 3: DRAG OR TAP NUMBER TO GROUP */}
      {tab === 'match' && (
        <div className="space-y-6">
          <BoboHelper
            message={matchFeedback.msg}
            mood={matchFeedback.mood}
            onSpeak={() => speakVi(matchFeedback.msg, soundEnabled)}
          />

          <div className="bg-white rounded-[2rem] border-4 border-[#B8E2FF] shadow-lg p-6 sm:p-8 space-y-8">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <div className="flex flex-wrap items-center justify-center gap-3 p-5 rounded-[1.75rem] bg-[#FEF9C3] min-w-[220px] max-w-md">
                {Array.from({ length: matchTarget }, (_, i) => (
                  <CountingItemSvg
                    key={i}
                    kind={NUMBER_THEMES[matchThemeIdx].kind}
                    className="w-14 h-14 sm:w-16 sm:h-16"
                  />
                ))}
              </div>

              <span className="font-display font-extrabold text-5xl text-slate-300">=</span>

              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const val = Number(e.dataTransfer.getData('text/plain'));
                  if (!Number.isNaN(val)) handleMatchAttempt(val);
                }}
                className={`w-32 h-32 sm:w-36 sm:h-36 rounded-[2rem] border-4 border-dashed flex items-center justify-center transition-all ${
                  matchPlaced !== null
                    ? 'bg-[#DCFCE7] border-[#22C55E] scale-105'
                    : 'bg-[#F0F9FF] border-[#38BDF8]'
                }`}
              >
                {matchPlaced !== null ? (
                  <span className="font-display font-extrabold text-6xl text-emerald-700">
                    {matchPlaced}
                  </span>
                ) : (
                  <span className="font-display font-bold text-5xl text-sky-300">?</span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {matchChoices.map((n) => (
                <button
                  key={n}
                  type="button"
                  draggable={matchPlaced === null}
                  onDragStart={(e) => e.dataTransfer.setData('text/plain', String(n))}
                  onClick={() => handleMatchAttempt(n)}
                  className={`h-20 rounded-[1.5rem] font-display font-extrabold text-4xl cursor-pointer tabular-nums ${
                    matchPlaced === n ? 'btn-3d-mint' : 'btn-3d-sky'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>

            {matchPlaced !== null && (
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={generateMatchRound}
                  className="btn-3d-amber font-display font-bold text-xl px-8 py-3.5 rounded-full flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-5 h-5" />
                  <span>Câu tiếp theo</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: MISSING NUMBER */}
      {tab === 'missing' && (
        <div className="space-y-6">
          <BoboHelper
            message={missingFeedback.msg}
            mood={missingFeedback.mood}
            onSpeak={() => speakVi(missingFeedback.msg, soundEnabled)}
          />

          <div className="bg-white rounded-[2rem] border-4 border-[#B8E2FF] shadow-lg p-6 sm:p-10 space-y-8">
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
              {missingSeq.map((val, i) => {
                const isHidden = i === missingIdx && !missingSolved;
                return (
                  <div
                    key={i}
                    className={`w-20 h-20 sm:w-28 sm:h-28 rounded-[1.75rem] flex items-center justify-center font-display font-extrabold text-4xl sm:text-6xl tabular-nums border-4 transition-all ${
                      isHidden
                        ? 'bg-[#FEF9C3] border-dashed border-[#F59E0B] text-[#D97706]'
                        : i === missingIdx && missingSolved
                          ? 'bg-[#DCFCE7] border-[#22C55E] text-emerald-700 animate-pop-in'
                          : 'bg-[#E6F5FF] border-[#7DD3FC] text-[#0369A1]'
                    }`}
                  >
                    {isHidden ? '?' : val}
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {missingChoices.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => handleMissingAnswer(c)}
                  className={`h-20 rounded-[1.5rem] font-display font-extrabold text-4xl cursor-pointer tabular-nums ${
                    missingSolved && c === missingSeq[missingIdx] ? 'btn-3d-mint' : 'btn-3d-white text-slate-700'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {missingSolved && (
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={generateMissingRound}
                  className="btn-3d-amber font-display font-bold text-xl px-8 py-3.5 rounded-full flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-5 h-5" />
                  <span>Tìm số mới</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 5: ORDER SMALLEST TO LARGEST */}
      {tab === 'order' && (
        <div className="space-y-6">
          <BoboHelper
            message={orderFeedback.msg}
            mood={orderFeedback.mood}
            onSpeak={() => speakVi(orderFeedback.msg, soundEnabled)}
          />

          <div className="bg-white rounded-[2rem] border-4 border-[#B8E2FF] shadow-lg p-6 sm:p-10 space-y-8">
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
              {Array.from({ length: 4 }, (_, i) => {
                const placed = orderPicked[i];
                return (
                  <div
                    key={i}
                    className={`w-20 h-20 sm:w-24 sm:h-24 rounded-[1.5rem] flex items-center justify-center font-display font-extrabold text-4xl tabular-nums border-4 transition-all ${
                      placed !== undefined
                        ? 'bg-[#DCFCE7] border-[#22C55E] text-emerald-700 animate-pop-in'
                        : 'bg-slate-50 border-dashed border-slate-300 text-slate-300'
                    }`}
                  >
                    {placed !== undefined ? placed : i + 1}
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {orderSource.map((n) => {
                const used = orderPicked.includes(n);
                return (
                  <button
                    key={n}
                    type="button"
                    disabled={used}
                    onClick={() => handleOrderPick(n)}
                    className={`h-20 rounded-[1.5rem] font-display font-extrabold text-4xl tabular-nums transition-all ${
                      used
                        ? 'bg-slate-100 text-slate-300 border-2 border-slate-200 cursor-default'
                        : 'btn-3d-lavender cursor-pointer'
                    }`}
                  >
                    {n}
                  </button>
                );
              })}
            </div>

            {orderSolved && (
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={generateOrderRound}
                  className="btn-3d-amber font-display font-bold text-xl px-8 py-3.5 rounded-full flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-5 h-5" />
                  <span>Xếp dãy số mới</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
