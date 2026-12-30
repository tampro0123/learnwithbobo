import React, { useEffect, useState } from 'react';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import { BoboHelper } from './BoboHelper';
import { LessonProgressBar } from './LessonProgressBar';
import { ENCOURAGE_MESSAGES, PRAISE_MESSAGES, TopicId } from '../lib/types';
import { playGentleRetry, playPop, playSuccess, playTap, speakVi } from '../lib/sound';

type ThinkTab = 'odd' | 'pattern' | 'memory' | 'diff' | 'same' | 'puzzle';

const ODD_ROUNDS = [
  { items: ['🍎', '🍌', '🍓', '🚗'], oddIdx: 3, hint: '3 món là trái cây ăn được, còn 1 món chạy trên đường!' },
  { items: ['🐶', '🐱', '🐰', '🎩'], oddIdx: 3, hint: '3 bạn là động vật dễ thương, 1 cái là mũ đội đầu!' },
  { items: ['🚌', '✈️', '🚢', '🌸'], oddIdx: 3, hint: '3 thứ là phương tiện đi lại, 1 thứ nở trên cành!' },
  { items: ['🍦', '🎂', '🍪', '⚽'], oddIdx: 3, hint: '3 món là bánh kẹo ngon, 1 món để đá bóng!' },
  { items: ['👕', '👗', '🧢', '🐸'], oddIdx: 3, hint: '3 thứ là quần áo, còn 1 bạn là chú ếch xanh!' },
];

const PATTERN_ROUNDS = [
  { seq: ['🔴', '🔵', '🔴', '🔵'], answer: '🔴', choices: ['🔴', '🟡', '🟢', '🔵'], label: 'Đỏ – Xanh – Đỏ – Xanh – ?' },
  { seq: ['⭐', '🌙', '⭐', '🌙'], answer: '⭐', choices: ['☀️', '⭐', '🌙', '☁️'], label: 'Sao – Trăng – Sao – Trăng – ?' },
  { seq: ['🟡', '🟡', '🟢', '🟡', '🟡'], answer: '🟢', choices: ['🔴', '🟡', '🟢', '🟣'], label: 'Vàng – Vàng – Xanh – Vàng – Vàng – ?' },
  { seq: ['🍎', '🍊', '🍇', '🍎', '🍊'], answer: '🍇', choices: ['🍎', '🍊', '🍇', '🍓'], label: 'Táo – Cam – Nho – Táo – Cam – ?' },
];

const SAME_ROUNDS = [
  { target: '🐻', options: ['🐱', '🐻', '🐶', '🐼'] },
  { target: '🦄', options: ['🐴', '🦄', '🐰', '🦊'] },
  { target: '🍓', options: ['🍎', '🍒', '🍓', '🍅'] },
  { target: '🦋', options: ['🐝', '🐞', '🦋', '🐛'] },
];

const DIFF_ROUNDS = [
  {
    sceneA: ['🌳', '🏠', '☀️', '🌸', '🐶', '☁️'],
    sceneB: ['🌳', '🏠', '☀️', '🌷', '🐶', '☁️'],
    diffIdx: 3,
    name: 'bông hoa',
  },
  {
    sceneA: ['🌈', '☁️', '🐱', '🎈', '🍀', '⭐'],
    sceneB: ['🌈', '☁️', '🐱', '🎈', '🍀', '🌙'],
    diffIdx: 5,
    name: 'ngôi sao / mặt trăng',
  },
  {
    sceneA: ['🍎', '🍌', '🍇', '🍓', '🍊', '🍉'],
    sceneB: ['🍎', '🍌', '🍇', '🍒', '🍊', '🍉'],
    diffIdx: 3,
    name: 'quả dâu / quả anh đào',
  },
];

const PUZZLE_ANIMALS = [
  { name: 'Chú gấu vui vẻ', pieces: ['🐻', '🍯', '🌲', '⭐'] },
  { name: 'Chú thỏ đáng yêu', pieces: ['🐰', '🥕', '🌸', '☀️'] },
  { name: 'Bạn mèo ngoan', pieces: ['🐱', '🐟', '🧶', '💗'] },
];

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

export function ThinkingModule({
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
  const [tab, setTab] = useState<ThinkTab>('odd');
  const [round, setRound] = useState(0);
  const [solved, setSolved] = useState(false);
  const [feedback, setFeedback] = useState<{ msg: string; mood: 'happy' | 'cheer' | 'encourage' }>({
    msg: 'Tìm đồ vật không cùng nhóm với các bạn nhé!',
    mood: 'happy',
  });

  // Memory game state
  const [memLevel, setMemLevel] = useState<'easy' | 'medium'>('easy');
  const [memCards, setMemCards] = useState<Array<{ id: number; emoji: string; flipped: boolean; matched: boolean }>>([]);
  const [memSelected, setMemSelected] = useState<number[]>([]);

  // Puzzle state
  const [puzzlePlaced, setPuzzlePlaced] = useState<number[]>([]);

  const initMemory = (lvl = memLevel) => {
    const base = lvl === 'easy' ? ['🐻', '🐰', '🐱', '🐶'] : ['🐻', '🐰', '🐱', '🐶', '🐼', '🐸'];
    const deck = shuffle([...base, ...base]).map((emoji, id) => ({
      id,
      emoji,
      flipped: false,
      matched: false,
    }));
    setMemCards(deck);
    setMemSelected([]);
    setSolved(false);
    const msg = 'Lật 2 thẻ giống nhau để ghép thành cặp nhé!';
    setFeedback({ msg, mood: 'happy' });
    speakVi(msg, soundEnabled);
  };

  useEffect(() => {
    setSolved(false);
    setPuzzlePlaced([]);
    if (tab === 'odd') {
      const msg = 'Đồ vật nào không cùng nhóm với 3 món còn lại?';
      setFeedback({ msg, mood: 'happy' });
      speakVi(msg, soundEnabled);
    } else if (tab === 'pattern') {
      const msg = 'Hình nào tiếp theo theo đúng quy luật vậy bé?';
      setFeedback({ msg, mood: 'happy' });
      speakVi(msg, soundEnabled);
    } else if (tab === 'same') {
      const msg = 'Bé hãy tìm hình giống hệt mẫu phía trên nhé!';
      setFeedback({ msg, mood: 'happy' });
      speakVi(msg, soundEnabled);
    } else if (tab === 'diff') {
      const msg = 'Hai bức tranh có 1 điểm khác nhau. Bé chạm vào chỗ khác nhé!';
      setFeedback({ msg, mood: 'happy' });
      speakVi(msg, soundEnabled);
    } else if (tab === 'memory') {
      initMemory(memLevel);
    } else if (tab === 'puzzle') {
      const msg = 'Chạm từng mảnh ghép theo thứ tự để hoàn thành bức tranh nhé!';
      setFeedback({ msg, mood: 'happy' });
      speakVi(msg, soundEnabled);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, round]);

  const succeed = (activity: string, skill: string) => {
    setSolved(true);
    const praise = PRAISE_MESSAGES[rand(0, PRAISE_MESSAGES.length - 1)];
    setFeedback({ msg: praise, mood: 'cheer' });
    playSuccess(soundEnabled);
    speakVi(praise, soundEnabled);
    onCelebrate();
    onEarnStar('thinking', activity, skill, tab);
  };

  const retry = (hint?: string) => {
    const msg = hint || ENCOURAGE_MESSAGES[rand(0, ENCOURAGE_MESSAGES.length - 1)];
    setFeedback({ msg, mood: 'encourage' });
    playGentleRetry(soundEnabled);
    speakVi(msg, soundEnabled);
  };

  const handleMemFlip = (idx: number) => {
    if (memSelected.length >= 2) return;
    const card = memCards[idx];
    if (card.flipped || card.matched) return;
    playPop(soundEnabled);

    const updated = memCards.map((c, i) => (i === idx ? { ...c, flipped: true } : c));
    const sel = [...memSelected, idx];
    setMemCards(updated);
    setMemSelected(sel);

    if (sel.length === 2) {
      const [first, second] = sel;
      if (updated[first].emoji === updated[second].emoji) {
        window.setTimeout(() => {
          const matchedDeck = updated.map((c, i) =>
            i === first || i === second ? { ...c, matched: true } : c,
          );
          setMemCards(matchedDeck);
          setMemSelected([]);
          playSuccess(soundEnabled);
          if (matchedDeck.every((c) => c.matched)) {
            succeed('Hoàn thành lật thẻ trí nhớ', 'Rèn luyện trí nhớ hình ảnh');
          }
        }, 420);
      } else {
        window.setTimeout(() => {
          setMemCards((prev) =>
            prev.map((c, i) => (i === first || i === second ? { ...c, flipped: false } : c)),
          );
          setMemSelected([]);
          playGentleRetry(soundEnabled);
        }, 780);
      }
    }
  };

  const oddData = ODD_ROUNDS[round % ODD_ROUNDS.length];
  const patData = PATTERN_ROUNDS[round % PATTERN_ROUNDS.length];
  const sameData = SAME_ROUNDS[round % SAME_ROUNDS.length];
  const diffData = DIFF_ROUNDS[round % DIFF_ROUNDS.length];
  const puzzleData = PUZZLE_ANIMALS[round % PUZZLE_ANIMALS.length];

  const tabs: Array<{ id: ThinkTab; label: string }> = [
    { id: 'odd', label: 'Khác nhóm' },
    { id: 'same', label: 'Tìm giống nhau' },
    { id: 'diff', label: 'Điểm khác biệt' },
    { id: 'pattern', label: 'Quy luật' },
    { id: 'memory', label: 'Trí nhớ' },
    { id: 'puzzle', label: 'Ghép hình' },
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
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#A16207]">
          Boo Rèn Luyện Tư Duy
        </h1>
      </div>

      <LessonProgressBar
        label="Tiến độ 6 trò chơi tư duy"
        done={completedIds.length}
        total={6}
        accentClass="from-amber-400 to-orange-400"
        bgClass="bg-[#FFF9DB] border-[#FFE899]"
        textClass="text-amber-900"
      />

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 bg-[#FFF9DB] p-2 rounded-[1.6rem] border-2 border-[#FFE899]">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              playTap(soundEnabled);
              setTab(t.id);
              setRound(0);
            }}
            className={`font-display font-bold text-sm sm:text-base px-4 py-2.5 rounded-full cursor-pointer whitespace-nowrap ${
              tab === t.id ? 'btn-3d-amber' : 'text-amber-900/80 hover:bg-white/70'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <BoboHelper
        message={feedback.msg}
        mood={feedback.mood}
        onSpeak={() => speakVi(feedback.msg, soundEnabled)}
      />

      <div className="bg-white rounded-[2rem] border-4 border-[#FFE899] shadow-lg p-6 sm:p-10 space-y-8">
        {/* Odd One Out */}
        {tab === 'odd' && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 max-w-3xl mx-auto">
            {oddData.items.map((emoji, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() =>
                  idx === oddData.oddIdx
                    ? succeed('Tìm đồ vật khác nhóm', 'Phân loại và tư duy logic')
                    : retry(oddData.hint)
                }
                className={`h-28 sm:h-32 rounded-[1.75rem] border-4 flex items-center justify-center text-6xl sm:text-7xl cursor-pointer transition-transform hover:scale-105 ${
                  solved && idx === oddData.oddIdx
                    ? 'bg-[#DCFCE7] border-[#22C55E]'
                    : 'bg-[#FFFDF7] border-slate-100 shadow-md'
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>
        )}

        {/* Find Identical */}
        {tab === 'same' && (
          <div className="space-y-8">
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-[2rem] bg-[#FEF9C3] border-4 border-[#FDE047] flex items-center justify-center text-7xl shadow-inner">
                {sameData.target}
              </div>
              <p className="font-display font-bold text-slate-600 mt-3">Hình mẫu</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {sameData.options.map((emoji, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    emoji === sameData.target
                      ? succeed('Tìm 2 hình giống nhau', 'Quan sát và nhận dạng hình')
                      : retry('Bé nhìn kỹ hình mẫu ở phía trên rồi chọn lại nhé!')
                  }
                  className={`h-28 rounded-[1.75rem] border-4 flex items-center justify-center text-6xl cursor-pointer hover:scale-105 transition-transform ${
                    solved && emoji === sameData.target
                      ? 'bg-[#DCFCE7] border-[#22C55E]'
                      : 'bg-white border-slate-100 shadow-md'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Spot the Difference */}
        {tab === 'diff' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[1.75rem] bg-[#E0F2FE] p-5 border-2 border-[#BAE6FD] space-y-3">
              <p className="font-display font-bold text-center text-sky-900 text-lg">Bức tranh A</p>
              <div className="grid grid-cols-3 gap-3">
                {diffData.sceneA.map((e, i) => (
                  <div key={i} className="h-20 rounded-2xl bg-white/85 flex items-center justify-center text-5xl">
                    {e}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.75rem] bg-[#FCE7F3] p-5 border-2 border-[#FBCFE8] space-y-3">
              <p className="font-display font-bold text-center text-pink-900 text-lg">
                Bức tranh B (Chạm vào chỗ khác!)
              </p>
              <div className="grid grid-cols-3 gap-3">
                {diffData.sceneB.map((e, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() =>
                      i === diffData.diffIdx
                        ? succeed('Tìm điểm khác biệt', 'Tập trung quan sát chi tiết')
                        : retry('Ô này giống tranh A rồi, bé tìm ô khác nhé!')
                    }
                    className={`h-20 rounded-2xl flex items-center justify-center text-5xl cursor-pointer transition-transform hover:scale-105 ${
                      solved && i === diffData.diffIdx
                        ? 'bg-[#DCFCE7] ring-4 ring-emerald-500'
                        : 'bg-white/90 shadow-sm'
                    }`}
                  >
                    {e}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Pattern Sequence */}
        {tab === 'pattern' && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-center gap-3 p-5 rounded-[1.75rem] bg-[#FFFDF7] border-2 border-amber-100">
              {patData.seq.map((e, idx) => (
                <div
                  key={idx}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white shadow-sm flex items-center justify-center text-4xl sm:text-5xl"
                >
                  {e}
                </div>
              ))}
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-4 border-dashed border-amber-400 bg-[#FEF9C3] flex items-center justify-center font-display font-extrabold text-4xl text-amber-600">
                {solved ? patData.answer : '?'}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {patData.choices.map((c, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    c === patData.answer
                      ? succeed('Hoàn thành quy luật hình ảnh', 'Tư duy quy luật màu sắc')
                      : retry('Nhìn thứ tự lặp lại ở trên nhé bé!')
                  }
                  className={`h-24 rounded-[1.5rem] border-4 flex items-center justify-center text-5xl cursor-pointer hover:scale-105 transition-transform ${
                    solved && c === patData.answer
                      ? 'bg-[#DCFCE7] border-[#22C55E]'
                      : 'bg-white border-slate-100 shadow-md'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Memory Cards */}
        {tab === 'memory' && (
          <div className="space-y-6">
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setMemLevel('easy');
                  initMemory('easy');
                }}
                className={`font-display font-bold px-5 py-2 rounded-full cursor-pointer ${
                  memLevel === 'easy' ? 'btn-3d-mint' : 'btn-3d-white'
                }`}
              >
                Dễ (4 cặp)
              </button>
              <button
                type="button"
                onClick={() => {
                  setMemLevel('medium');
                  initMemory('medium');
                }}
                className={`font-display font-bold px-5 py-2 rounded-full cursor-pointer ${
                  memLevel === 'medium' ? 'btn-3d-sky' : 'btn-3d-white'
                }`}
              >
                Vừa (6 cặp)
              </button>
            </div>

            <div
              className={`grid gap-3 sm:gap-4 max-w-2xl mx-auto ${
                memLevel === 'easy' ? 'grid-cols-4' : 'grid-cols-3 sm:grid-cols-4'
              }`}
            >
              {memCards.map((card, idx) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleMemFlip(idx)}
                  className={`h-22 sm:h-28 rounded-3xl border-4 flex items-center justify-center text-5xl sm:text-6xl cursor-pointer transition-all duration-200 ${
                    card.flipped || card.matched
                      ? card.matched
                        ? 'bg-[#DCFCE7] border-[#22C55E] scale-95'
                        : 'bg-white border-sky-300 shadow-md'
                      : 'btn-3d-lavender text-3xl font-display font-extrabold'
                  }`}
                >
                  {card.flipped || card.matched ? card.emoji : '?'}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Simple 4-Piece Picture Puzzle */}
        {tab === 'puzzle' && (
          <div className="space-y-6 text-center">
            <h3 className="font-display font-extrabold text-2xl text-slate-700">
              Bộ tranh: {puzzleData.name}
            </h3>

            <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto p-3 rounded-[2rem] bg-[#FEF9C3] border-4 border-[#FDE047]">
              {puzzleData.pieces.map((emoji, idx) => {
                const placed = puzzlePlaced.includes(idx);
                return (
                  <div
                    key={idx}
                    className={`h-28 rounded-2xl border-2 flex items-center justify-center text-6xl transition-all ${
                      placed
                        ? 'bg-white border-emerald-400 animate-pop-in'
                        : 'bg-amber-50 border-dashed border-amber-300 text-amber-300 text-4xl font-display font-bold'
                    }`}
                  >
                    {placed ? emoji : idx + 1}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {puzzleData.pieces.map((emoji, idx) => {
                const used = puzzlePlaced.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={used}
                    onClick={() => {
                      playPop(soundEnabled);
                      const next = [...puzzlePlaced, idx];
                      setPuzzlePlaced(next);
                      if (next.length === puzzleData.pieces.length) {
                        succeed(`Ghép xong tranh ${puzzleData.name}`, 'Ghép hình và tư duy không gian');
                      }
                    }}
                    className={`w-22 h-22 rounded-3xl text-5xl flex items-center justify-center transition-all ${
                      used
                        ? 'bg-slate-100 opacity-40 cursor-default'
                        : 'btn-3d-white cursor-pointer hover:scale-110'
                    }`}
                  >
                    {emoji}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {solved && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => {
                if (tab === 'memory') initMemory(memLevel);
                else setRound((r) => r + 1);
              }}
              className="btn-3d-amber font-display font-bold text-xl px-8 py-3.5 rounded-full flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-5 h-5" />
              <span>Chơi thử thách mới</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
