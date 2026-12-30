import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, ChevronLeft, ChevronRight, RefreshCw, Volume2 } from 'lucide-react';
import { BoboHelper } from './BoboHelper';
import { LessonProgressBar } from './LessonProgressBar';
import { VIETNAMESE_ALPHABET, LetterEntry } from '../data/curriculum';
import { ENCOURAGE_MESSAGES, PRAISE_MESSAGES, TopicId } from '../lib/types';
import { playGentleRetry, playPop, playSuccess, playTap, speakVi } from '../lib/sound';

type AlphaTab = 'learn' | 'same' | 'listen' | 'match' | 'missing';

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

function pickFourLetters(target: LetterEntry): LetterEntry[] {
  const others = shuffle(VIETNAMESE_ALPHABET.filter((l) => l.letter !== target.letter)).slice(0, 3);
  return shuffle([target, ...others]);
}

export function AlphabetModule({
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
  const [tab, setTab] = useState<AlphaTab>('learn');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [bounceKey, setBounceKey] = useState(0);

  // Game state
  const [target, setTarget] = useState<LetterEntry>(VIETNAMESE_ALPHABET[0]);
  const [options, setOptions] = useState<LetterEntry[]>(() => pickFourLetters(VIETNAMESE_ALPHABET[0]));
  const [missingSeq, setMissingSeq] = useState<LetterEntry[]>([]);
  const [missingIdx, setMissingIdx] = useState(2);
  const [solved, setSolved] = useState(false);
  const [feedback, setFeedback] = useState<{ msg: string; mood: 'happy' | 'cheer' | 'encourage' }>({
    msg: 'Bé hãy chạm vào chữ cái để nghe đọc nhé!',
    mood: 'happy',
  });

  const currentLetter = VIETNAMESE_ALPHABET[currentIdx];

  const setupGame = (mode: AlphaTab) => {
    setSolved(false);
    if (mode === 'missing') {
      const start = rand(0, VIETNAMESE_ALPHABET.length - 4);
      const seq = VIETNAMESE_ALPHABET.slice(start, start + 4);
      const hideIdx = rand(1, 3);
      setMissingSeq(seq);
      setMissingIdx(hideIdx);
      setTarget(seq[hideIdx]);
      setOptions(pickFourLetters(seq[hideIdx]));
      const msg = 'Chữ cái nào còn thiếu ở dấu hỏi chấm vậy bé?';
      setFeedback({ msg, mood: 'happy' });
      speakVi(msg, soundEnabled);
      return;
    }

    const picked = VIETNAMESE_ALPHABET[rand(0, VIETNAMESE_ALPHABET.length - 1)];
    setTarget(picked);
    setOptions(pickFourLetters(picked));

    if (mode === 'same') {
      const msg = `Bé hãy tìm chữ cái giống chữ ${picked.letter} nhé!`;
      setFeedback({ msg, mood: 'happy' });
      speakVi(msg, soundEnabled);
    } else if (mode === 'listen') {
      const msg = 'Nghe Bobo đọc rồi chọn chữ cái đúng nhé!';
      setFeedback({ msg, mood: 'happy' });
      speakVi(`Bé hãy chọn chữ ${picked.letter}`, soundEnabled);
    } else if (mode === 'match') {
      const msg = `Từ "${picked.word}" bắt đầu bằng chữ cái nào?`;
      setFeedback({ msg, mood: 'happy' });
      speakVi(msg, soundEnabled);
    }
  };

  useEffect(() => {
    if (tab !== 'learn') setupGame(tab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const speakLetter = (entry: LetterEntry) => {
    setBounceKey((k) => k + 1);
    playPop(soundEnabled);
    speakVi(`Chữ ${entry.letter}. ${entry.word}. ${entry.phrase}.`, soundEnabled);
  };

  const handleSelectLearn = (idx: number) => {
    setCurrentIdx(idx);
    speakLetter(VIETNAMESE_ALPHABET[idx]);
  };

  const handleAnswer = (picked: LetterEntry) => {
    if (solved) return;
    if (picked.letter === target.letter) {
      setSolved(true);
      const praise = PRAISE_MESSAGES[rand(0, PRAISE_MESSAGES.length - 1)];
      setFeedback({
        msg: `${praise} Chữ ${target.letter} – ${target.word}!`,
        mood: 'cheer',
      });
      playSuccess(soundEnabled);
      speakVi(`Đúng rồi! Chữ ${target.letter}, ${target.word}!`, soundEnabled);
      onCelebrate();
      onEarnStar('alphabet', `Nhận biết chữ ${target.letter} (${target.word})`, 'Bảng chữ cái tiếng Việt A–Y', target.letter);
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
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#047857]">
          Boo Làm Quen Chữ Cái
        </h1>
      </div>

      <LessonProgressBar
        label="Tiến độ bảng 29 chữ cái tiếng Việt"
        done={completedIds.length}
        total={VIETNAMESE_ALPHABET.length}
        accentClass="from-emerald-400 to-lime-400"
        bgClass="bg-[#E8FBF0] border-[#B8F0D0]"
        textClass="text-emerald-900"
      />

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 bg-[#E8FBF0] p-2 rounded-[1.6rem] border-2 border-[#B8F0D0]">
        {[
          { id: 'learn' as AlphaTab, label: '29 Chữ cái' },
          { id: 'same' as AlphaTab, label: 'Tìm chữ giống' },
          { id: 'listen' as AlphaTab, label: 'Nghe chọn chữ' },
          { id: 'match' as AlphaTab, label: 'Ghép với hình' },
          { id: 'missing' as AlphaTab, label: 'Chữ còn thiếu' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              playTap(soundEnabled);
              setTab(item.id);
            }}
            className={`font-display font-bold text-sm sm:text-base px-4 py-2.5 rounded-full cursor-pointer whitespace-nowrap ${
              tab === item.id ? 'btn-3d-mint' : 'text-emerald-900/75 hover:bg-white/70'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* TAB 1: LEARN ALL 29 VIETNAMESE LETTERS */}
      {tab === 'learn' && (
        <div className="space-y-6">
          <div
            className="rounded-[2rem] border-4 border-white shadow-lg p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            style={{ backgroundColor: currentLetter.bg }}
          >
            <div className="md:col-span-6 flex flex-col items-center gap-4 text-center">
              <div className="flex items-center justify-between w-full max-w-xs">
                <button
                  type="button"
                  onClick={() =>
                    handleSelectLearn(
                      currentIdx > 0 ? currentIdx - 1 : VIETNAMESE_ALPHABET.length - 1,
                    )
                  }
                  className="btn-3d-white w-12 h-12 rounded-2xl flex items-center justify-center cursor-pointer"
                  aria-label="Chữ trước"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <span className="font-display font-bold text-slate-600">
                  {currentIdx + 1} / {VIETNAMESE_ALPHABET.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    handleSelectLearn((currentIdx + 1) % VIETNAMESE_ALPHABET.length)
                  }
                  className="btn-3d-white w-12 h-12 rounded-2xl flex items-center justify-center cursor-pointer"
                  aria-label="Chữ tiếp theo"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              <button
                key={bounceKey}
                type="button"
                onClick={() => speakLetter(currentLetter)}
                className="font-display font-extrabold text-[6.5rem] sm:text-[8.5rem] leading-none animate-pop-in hover:scale-105 active:scale-95 transition-transform cursor-pointer select-none"
                style={{ color: currentLetter.accent }}
                aria-label={`Nghe đọc chữ ${currentLetter.letter}`}
              >
                {currentLetter.letter}
              </button>

              <p className="font-display font-bold text-xl text-slate-600">
                Chữ in thường: <span style={{ color: currentLetter.accent }}>{currentLetter.letter.toLowerCase()}</span>
              </p>

              <button
                type="button"
                onClick={() => speakLetter(currentLetter)}
                className="btn-3d-amber font-display font-bold text-lg px-7 py-3 rounded-full flex items-center gap-2 cursor-pointer"
              >
                <Volume2 className="w-5 h-5" />
                <span>Nghe đọc chữ {currentLetter.letter}</span>
              </button>
            </div>

            <div className="md:col-span-6 flex flex-col items-center text-center bg-white/85 rounded-[2rem] p-6 sm:p-8 shadow-sm gap-3">
              <button
                type="button"
                onClick={() => speakLetter(currentLetter)}
                className="text-8xl sm:text-9xl leading-none hover:scale-110 transition-transform cursor-pointer"
                role="img"
                aria-label={currentLetter.word}
              >
                {currentLetter.emoji}
              </button>
              <p className="font-display font-extrabold text-4xl text-slate-800 mt-1">
                <span style={{ color: currentLetter.accent }} className="underline decoration-4 underline-offset-4">
                  {currentLetter.word.charAt(0)}
                </span>
                {currentLetter.word.slice(1)}
              </p>
              <p className="font-semibold text-lg text-slate-600">{currentLetter.phrase}</p>

              <button
                type="button"
                onClick={() => {
                  onEarnStar('alphabet', `Học chữ ${currentLetter.letter} (${currentLetter.word})`, 'Làm quen bảng chữ cái', currentLetter.letter);
                  onCelebrate();
                  playSuccess(soundEnabled);
                  handleSelectLearn((currentIdx + 1) % VIETNAMESE_ALPHABET.length);
                }}
                className="btn-3d-mint font-display font-bold text-base px-6 py-3 rounded-full mt-2 cursor-pointer"
              >
                Học xong, sang chữ tiếp theo!
              </button>
            </div>
          </div>

          {/* All 29 Letters Board */}
          <div className="bg-white rounded-[2rem] border-2 border-slate-100 shadow-sm p-5">
            <p className="font-display font-bold text-slate-600 mb-3 text-base">
              Chạm để học từng chữ cái tiếng Việt (bao gồm Ă, Â, Đ, Ê, Ô, Ơ, Ư):
            </p>
            <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2.5">
              {VIETNAMESE_ALPHABET.map((entry, idx) => {
                const isDone = completedIds.includes(entry.letter);
                return (
                  <button
                    key={entry.letter}
                    type="button"
                    onClick={() => handleSelectLearn(idx)}
                    className={`relative h-13 sm:h-14 rounded-2xl font-display font-extrabold text-2xl cursor-pointer transition-all ${
                      idx === currentIdx
                        ? 'btn-3d-mint scale-105'
                        : 'btn-3d-white text-slate-700'
                    }`}
                  >
                    {entry.letter}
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

      {/* QUIZ MODES */}
      {tab !== 'learn' && (
        <div className="space-y-6">
          <BoboHelper
            message={feedback.msg}
            mood={feedback.mood}
            onSpeak={() =>
              tab === 'listen'
                ? speakVi(`Bé hãy chọn chữ ${target.letter}`, soundEnabled)
                : speakVi(feedback.msg, soundEnabled)
            }
          />

          <div className="bg-white rounded-[2rem] border-4 border-[#B8F0D0] shadow-lg p-6 sm:p-10 space-y-8">
            {tab === 'same' && (
              <div className="flex flex-col items-center">
                <div
                  className="w-36 h-36 rounded-[2rem] flex items-center justify-center font-display font-extrabold text-7xl shadow-inner border-4 border-white"
                  style={{ backgroundColor: target.bg, color: target.accent }}
                >
                  {target.letter}
                </div>
              </div>
            )}

            {tab === 'listen' && (
              <div className="flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={() => speakVi(`Chữ ${target.letter}`, soundEnabled)}
                  className="btn-3d-sky font-display font-extrabold text-2xl px-10 py-6 rounded-[2rem] flex items-center gap-3 cursor-pointer"
                >
                  <Volume2 className="w-9 h-9" />
                  <span>Nghe âm thanh chữ cái</span>
                </button>
              </div>
            )}

            {tab === 'match' && (
              <div className="flex flex-col items-center gap-2 py-4 rounded-[1.75rem]" style={{ backgroundColor: target.bg }}>
                <span className="text-8xl leading-none" role="img" aria-label={target.word}>
                  {target.emoji}
                </span>
                <p className="font-display font-extrabold text-3xl text-slate-800 mt-1">
                  {solved ? target.word : `_${target.word.slice(1)}`}
                </p>
                <p className="font-semibold text-slate-600">{target.phrase}</p>
              </div>
            )}

            {tab === 'missing' && (
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
                {missingSeq.map((item, i) => {
                  const hidden = i === missingIdx && !solved;
                  return (
                    <div
                      key={item.letter}
                      className={`w-20 h-20 sm:w-28 sm:h-28 rounded-[1.75rem] border-4 flex items-center justify-center font-display font-extrabold text-5xl sm:text-6xl ${
                        hidden
                          ? 'bg-[#FEF9C3] border-dashed border-[#F59E0B] text-amber-500'
                          : i === missingIdx && solved
                            ? 'bg-[#DCFCE7] border-[#22C55E] text-emerald-700 animate-pop-in'
                            : 'bg-[#E8FBF0] border-[#6EE7B7] text-emerald-800'
                      }`}
                    >
                      {hidden ? '?' : item.letter}
                    </div>
                  );
                })}
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {options.map((opt) => (
                <button
                  key={opt.letter}
                  type="button"
                  onClick={() => handleAnswer(opt)}
                  className={`h-24 rounded-[1.6rem] font-display font-extrabold text-5xl cursor-pointer ${
                    solved && opt.letter === target.letter
                      ? 'btn-3d-mint'
                      : 'btn-3d-white text-slate-800'
                  }`}
                >
                  {opt.letter}
                </button>
              ))}
            </div>

            {solved && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setupGame(tab)}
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
