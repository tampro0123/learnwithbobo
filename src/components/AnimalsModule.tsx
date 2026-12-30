import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, RefreshCw, Volume2 } from 'lucide-react';
import { BoboHelper } from './BoboHelper';
import { LessonProgressBar } from './LessonProgressBar';
import { ANIMALS_DATA, AnimalEntry } from '../data/curriculum';
import { ENCOURAGE_MESSAGES, PRAISE_MESSAGES, TopicId } from '../lib/types';
import { playGentleRetry, playPop, playSuccess, playTap, speakVi } from '../lib/sound';

type AnimalsTab = 'learn' | 'sound' | 'habitat';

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

export function AnimalsModule({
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
  const [tab, setTab] = useState<AnimalsTab>('learn');
  const [selected, setSelected] = useState<AnimalEntry>(ANIMALS_DATA[0]);

  const [target, setTarget] = useState<AnimalEntry>(ANIMALS_DATA[0]);
  const [options, setOptions] = useState<AnimalEntry[]>(() => ANIMALS_DATA.slice(0, 4));
  const [solved, setSolved] = useState(false);
  const [feedback, setFeedback] = useState<{ msg: string; mood: 'happy' | 'cheer' | 'encourage' }>({
    msg: 'Chạm vào từng bạn động vật để nghe tiếng kêu nhé Boo!',
    mood: 'happy',
  });

  const setupQuiz = (mode: AnimalsTab) => {
    const picked = ANIMALS_DATA[rand(0, ANIMALS_DATA.length - 1)];
    const others = shuffle(ANIMALS_DATA.filter((a) => a.id !== picked.id)).slice(0, 3);
    setTarget(picked);
    setOptions(shuffle([picked, ...others]));
    setSolved(false);

    if (mode === 'sound') {
      const msg = `Ai kêu "${picked.soundLabel}" vậy Boo nhỉ?`;
      setFeedback({ msg, mood: 'happy' });
      speakVi(msg, soundEnabled);
    } else if (mode === 'habitat') {
      const msg = `Bạn ${picked.name.toLowerCase()} sống ở đâu vậy Boo?`;
      setFeedback({ msg, mood: 'happy' });
      speakVi(msg, soundEnabled);
    }
  };

  useEffect(() => {
    if (tab !== 'learn') setupQuiz(tab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const handleLearnSelect = (animal: AnimalEntry) => {
    setSelected(animal);
    playPop(soundEnabled);
    speakVi(`${animal.name}. ${animal.spokenSound}`, soundEnabled);
  };

  const handleSoundAnswer = (choice: AnimalEntry) => {
    if (solved) return;
    if (choice.id === target.id) {
      setSolved(true);
      const praise = PRAISE_MESSAGES[rand(0, PRAISE_MESSAGES.length - 1)];
      setFeedback({ msg: `${praise} Đúng là ${target.name.toLowerCase()}!`, mood: 'cheer' });
      playSuccess(soundEnabled);
      speakVi(`${praise} ${target.name}!`, soundEnabled);
      onCelebrate();
      onEarnStar('animals', `Nhận biết tiếng kêu ${target.name}`, 'Nhận biết động vật và tiếng kêu', target.id);
    } else {
      const msg = ENCOURAGE_MESSAGES[rand(0, ENCOURAGE_MESSAGES.length - 1)];
      setFeedback({ msg, mood: 'encourage' });
      playGentleRetry(soundEnabled);
      speakVi(msg, soundEnabled);
    }
  };

  const handleHabitatAnswer = (habitat: AnimalEntry['habitat']) => {
    if (solved) return;
    if (habitat === target.habitat) {
      setSolved(true);
      const praise = PRAISE_MESSAGES[rand(0, PRAISE_MESSAGES.length - 1)];
      setFeedback({ msg: `${praise} ${target.name} – ${target.habitatLabel}!`, mood: 'cheer' });
      playSuccess(soundEnabled);
      speakVi(`${praise} ${target.name} ${target.habitatLabel}!`, soundEnabled);
      onCelebrate();
      onEarnStar('animals', `Nơi sống của ${target.name}`, 'Phân biệt môi trường sống động vật', target.id);
    } else {
      const msg = ENCOURAGE_MESSAGES[rand(0, ENCOURAGE_MESSAGES.length - 1)];
      setFeedback({ msg, mood: 'encourage' });
      playGentleRetry(soundEnabled);
      speakVi(msg, soundEnabled);
    }
  };

  const habitats: Array<{ id: AnimalEntry['habitat']; label: string; emoji: string; bg: string }> = [
    { id: 'farm', label: 'Trang trại & gần nhà', emoji: '🏡', bg: 'bg-[#FEF3C7] border-[#FDE047]' },
    { id: 'forest', label: 'Rừng xanh & bãi cỏ', emoji: '🌳', bg: 'bg-[#DCFCE7] border-[#86EFAC]' },
    { id: 'water', label: 'Ao hồ & đại dương', emoji: '🌊', bg: 'bg-[#E0F2FE] border-[#7DD3FC]' },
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
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#047857]">
          Boo Khám Phá Con Vật
        </h1>
      </div>

      <LessonProgressBar
        label="Tiến độ thế giới động vật"
        done={completedIds.length}
        total={ANIMALS_DATA.length}
        accentClass="from-emerald-400 to-teal-400"
        bgClass="bg-[#ECFDF5] border-[#A7F3D0]"
        textClass="text-emerald-900"
      />

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 bg-[#ECFDF5] p-2 rounded-[1.6rem] border-2 border-[#A7F3D0]">
        {[
          { id: 'learn' as AnimalsTab, label: '12 Bạn động vật' },
          { id: 'sound' as AnimalsTab, label: 'Đoán tiếng kêu' },
          { id: 'habitat' as AnimalsTab, label: 'Nhà của ai?' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              playTap(soundEnabled);
              setTab(item.id);
            }}
            className={`font-display font-bold text-base px-5 py-2.5 rounded-full cursor-pointer whitespace-nowrap ${
              tab === item.id ? 'btn-3d-mint' : 'text-emerald-900/75 hover:bg-white/70'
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
            <div className="md:col-span-5 flex flex-col items-center gap-3 text-center">
              <button
                type="button"
                onClick={() => handleLearnSelect(selected)}
                className="text-[7.5rem] sm:text-[9rem] leading-none hover:scale-110 active:scale-95 transition-transform cursor-pointer"
                aria-label={`Nghe tiếng kêu ${selected.name}`}
              >
                {selected.emoji}
              </button>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-800">
                {selected.name}
              </h2>
              <span className="font-display font-bold text-lg text-emerald-700">
                {selected.soundLabel}
              </span>
            </div>

            <div className="md:col-span-7 bg-white/90 rounded-[2rem] p-6 sm:p-8 shadow-sm space-y-4 text-center md:text-left">
              <p className="font-display font-bold text-xl text-slate-700">
                Nơi sống: <span className="text-emerald-600">{selected.habitatLabel}</span>
              </p>
              <p className="font-semibold text-base sm:text-lg text-slate-600 leading-relaxed">
                {selected.fact}
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => speakVi(`${selected.name}. ${selected.spokenSound} ${selected.fact}`, soundEnabled)}
                  className="btn-3d-sky font-display font-bold text-base px-6 py-3 rounded-full flex items-center gap-2 cursor-pointer"
                >
                  <Volume2 className="w-5 h-5" />
                  <span>Nghe giới thiệu</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onEarnStar('animals', `Học bạn ${selected.name}`, 'Khám phá thế giới động vật', selected.id);
                    onCelebrate();
                    playSuccess(soundEnabled);
                    const nextIdx = (ANIMALS_DATA.findIndex((a) => a.id === selected.id) + 1) % ANIMALS_DATA.length;
                    handleLearnSelect(ANIMALS_DATA[nextIdx]);
                  }}
                  className="btn-3d-amber font-display font-bold text-base px-6 py-3 rounded-full cursor-pointer"
                >
                  Học xong bạn này!
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {ANIMALS_DATA.map((animal) => {
              const isDone = completedIds.includes(animal.id);
              const isActive = selected.id === animal.id;
              return (
                <button
                  key={animal.id}
                  type="button"
                  onClick={() => handleLearnSelect(animal)}
                  className={`relative rounded-3xl p-3 bg-white border-4 flex flex-col items-center gap-1 cursor-pointer transition-all ${
                    isActive ? 'border-emerald-400 scale-105 shadow-md' : 'border-slate-100 hover:scale-[1.03]'
                  }`}
                >
                  {isDone && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 absolute top-2 right-2" />
                  )}
                  <span className="text-4xl sm:text-5xl leading-none">{animal.emoji}</span>
                  <span className="font-display font-bold text-xs sm:text-sm text-slate-700 mt-1">
                    {animal.name.replace('Con ', '')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'sound' && (
        <div className="space-y-6">
          <BoboHelper
            message={feedback.msg}
            mood={feedback.mood}
            onSpeak={() => speakVi(feedback.msg, soundEnabled)}
          />
          <div className="bg-white rounded-[2rem] border-4 border-[#A7F3D0] shadow-lg p-6 sm:p-10 space-y-8">
            <div className="flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={() => speakVi(target.spokenSound, soundEnabled)}
                className="btn-3d-sky font-display font-extrabold text-2xl sm:text-3xl px-9 py-5 rounded-[2rem] flex items-center gap-3 cursor-pointer"
              >
                <Volume2 className="w-8 h-8" />
                <span>“{target.soundLabel}”</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {options.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => handleSoundAnswer(a)}
                  className={`rounded-[1.75rem] p-5 border-4 flex flex-col items-center gap-2 cursor-pointer transition-transform hover:scale-105 ${
                    solved && a.id === target.id
                      ? 'bg-[#DCFCE7] border-[#22C55E]'
                      : 'bg-[#FFFDF7] border-slate-100 shadow-md'
                  }`}
                >
                  <span className="text-6xl leading-none">{a.emoji}</span>
                  <span className="font-display font-bold text-base text-slate-700">{a.name}</span>
                </button>
              ))}
            </div>

            {solved && (
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => setupQuiz('sound')}
                  className="btn-3d-amber font-display font-bold text-xl px-8 py-3.5 rounded-full flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-5 h-5" />
                  <span>Đoán bạn khác nhé!</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'habitat' && (
        <div className="space-y-6">
          <BoboHelper
            message={feedback.msg}
            mood={feedback.mood}
            onSpeak={() => speakVi(feedback.msg, soundEnabled)}
          />
          <div className="bg-white rounded-[2rem] border-4 border-[#A7F3D0] shadow-lg p-6 sm:p-10 space-y-8">
            <div className="flex flex-col items-center gap-2 py-4 rounded-[1.75rem]" style={{ backgroundColor: target.bg }}>
              <span className="text-8xl leading-none">{target.emoji}</span>
              <span className="font-display font-extrabold text-3xl text-slate-800">{target.name}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {habitats.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => handleHabitatAnswer(h.id)}
                  className={`rounded-[1.75rem] border-4 p-6 flex flex-col items-center gap-2 cursor-pointer transition-transform hover:scale-105 ${
                    solved && h.id === target.habitat ? 'bg-[#DCFCE7] border-[#22C55E]' : h.bg
                  }`}
                >
                  <span className="text-6xl leading-none">{h.emoji}</span>
                  <span className="font-display font-extrabold text-lg text-slate-800 text-center">
                    {h.label}
                  </span>
                </button>
              ))}
            </div>

            {solved && (
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => setupQuiz('habitat')}
                  className="btn-3d-amber font-display font-bold text-xl px-8 py-3.5 rounded-full flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-5 h-5" />
                  <span>Tìm nhà bạn tiếp theo</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
