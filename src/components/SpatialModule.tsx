import React, { useEffect, useState } from 'react';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import { BoboHelper } from './BoboHelper';
import { LessonProgressBar } from './LessonProgressBar';
import { ENCOURAGE_MESSAGES, PRAISE_MESSAGES, TopicId } from '../lib/types';
import { playGentleRetry, playPop, playSuccess, playTap, speakVi } from '../lib/sound';

type SpatialSceneId = 'updown' | 'leftright' | 'frontback' | 'inout' | 'tallshort' | 'nearfar';

interface SpatialChallenge {
  id: SpatialSceneId;
  title: string;
  question: string;
  target: 'a' | 'b';
  labelA: string;
  labelB: string;
  hint: string;
}

const SCENES: SpatialChallenge[] = [
  {
    id: 'updown',
    title: 'Trên – Dưới',
    question: 'Bé hãy chạm vào chú mèo đang ngồi ở PHÍA TRÊN chiếc ghế nhé!',
    target: 'a',
    labelA: 'Mèo ở trên ghế',
    labelB: 'Bóng ở dưới ghế',
    hint: 'Con mèo ở trên cao, quả bóng ở dưới thấp nè!',
  },
  {
    id: 'updown',
    title: 'Trên – Dưới',
    question: 'Bé hãy chạm vào quả bóng nằm ở PHÍA DƯỚI chiếc bàn nhé!',
    target: 'b',
    labelA: 'Mèo ở trên ghế',
    labelB: 'Bóng ở dưới ghế',
    hint: 'Nhìn xuống dưới chân ghế nhé bé yêu!',
  },
  {
    id: 'leftright',
    title: 'Trái – Phải',
    question: 'Bé hãy chạm vào bạn thỏ đứng ở BÊN TRÁI cái cây nhé!',
    target: 'a',
    labelA: 'Thỏ ở bên trái',
    labelB: 'Gấu ở bên phải',
    hint: 'Bên trái là phía bàn tay trái của bé đó!',
  },
  {
    id: 'leftright',
    title: 'Trái – Phải',
    question: 'Bé hãy chạm vào bạn gấu ở BÊN PHẢI ngôi nhà nhé!',
    target: 'b',
    labelA: 'Thỏ ở bên trái',
    labelB: 'Gấu ở bên phải',
    hint: 'Nhìn sang phía tay phải của màn hình nhé!',
  },
  {
    id: 'frontback',
    title: 'Trước – Sau',
    question: 'Bé hãy chọn con vật đang đứng PHÍA SAU cái cây nhé!',
    target: 'b',
    labelA: 'Cún phía trước cây',
    labelB: 'Thỏ phía sau cây',
    hint: 'Có đôi tai dài đang lấp ló đằng sau tán cây kìa!',
  },
  {
    id: 'inout',
    title: 'Trong – Ngoài',
    question: 'Bé hãy chạm hoặc kéo quả bóng để đưa VÀO TRONG chiếc hộp nhé!',
    target: 'a',
    labelA: 'Đưa vào trong hộp',
    labelB: 'Để ngoài hộp',
    hint: 'Chạm vào quả bóng xanh để bỏ gọn vào chiếc hộp nhé!',
  },
  {
    id: 'tallshort',
    title: 'Cao – Thấp',
    question: 'Bé hãy chạm vào bạn động vật CAO hơn nhé!',
    target: 'a',
    labelA: 'Hươu cao cổ (Cao)',
    labelB: 'Chú vịt nhỏ (Thấp)',
    hint: 'Bạn nào có cái cổ thật dài vươn tới mây nào?',
  },
  {
    id: 'nearfar',
    title: 'Gần – Xa',
    question: 'Bé hãy chạm vào bạn gấu đang đứng GẦN ngôi nhà nhất nhé!',
    target: 'a',
    labelA: 'Gấu đứng gần nhà',
    labelB: 'Chim bay xa nhà',
    hint: 'Bạn ở ngay sát bên cửa ngôi nhà đó bé!',
  },
];

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function SpatialModule({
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
  const [sceneIdx, setSceneIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [ballInBox, setBallInBox] = useState(false);
  const [feedback, setFeedback] = useState<{ msg: string; mood: 'happy' | 'cheer' | 'encourage' }>({
    msg: SCENES[0].question,
    mood: 'happy',
  });

  const current = SCENES[sceneIdx];

  useEffect(() => {
    setSolved(false);
    setBallInBox(false);
    setFeedback({ msg: current.question, mood: 'happy' });
    speakVi(current.question, soundEnabled);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sceneIdx]);

  const handlePick = (choice: 'a' | 'b') => {
    if (solved) return;
    if (current.id === 'inout' && choice === 'a') {
      setBallInBox(true);
    }
    if (choice === current.target) {
      setSolved(true);
      const praise = PRAISE_MESSAGES[rand(0, PRAISE_MESSAGES.length - 1)];
      setFeedback({
        msg: `${praise} ${current.target === 'a' ? current.labelA : current.labelB}!`,
        mood: 'cheer',
      });
      playSuccess(soundEnabled);
      speakVi(`${praise} ${current.target === 'a' ? current.labelA : current.labelB}!`, soundEnabled);
      onCelebrate();
      onEarnStar('spatial', `Thực hành ${current.title}`, `Nhận biết vị trí ${current.title}`, current.id);
    } else {
      const msg = `${ENCOURAGE_MESSAGES[0]} ${current.hint}`;
      setFeedback({ msg, mood: 'encourage' });
      playGentleRetry(soundEnabled);
      speakVi(msg, soundEnabled);
    }
  };

  const quickTabs: Array<{ id: SpatialSceneId; label: string; firstIdx: number }> = [
    { id: 'updown', label: 'Trên – Dưới', firstIdx: 0 },
    { id: 'leftright', label: 'Trái – Phải', firstIdx: 2 },
    { id: 'frontback', label: 'Trước – Sau', firstIdx: 4 },
    { id: 'inout', label: 'Trong – Ngoài', firstIdx: 5 },
    { id: 'tallshort', label: 'Cao – Thấp', firstIdx: 6 },
    { id: 'nearfar', label: 'Gần – Xa', firstIdx: 7 },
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
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#BE185D]">
          Boo Học Vị Trí Không Gian
        </h1>
      </div>

      <LessonProgressBar
        label="Tiến độ 6 khái niệm vị trí"
        done={completedIds.length}
        total={6}
        accentClass="from-pink-400 to-rose-400"
        bgClass="bg-[#FFEAF2] border-[#FFC7DC]"
        textClass="text-pink-900"
      />

      {/* Category tabs */}
      <div className="flex flex-wrap items-center gap-2 bg-[#FFEAF2] p-2 rounded-[1.6rem] border-2 border-[#FFC7DC]">
        {quickTabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              playTap(soundEnabled);
              setSceneIdx(t.firstIdx);
            }}
            className={`font-display font-bold text-sm sm:text-base px-4 py-2.5 rounded-full cursor-pointer whitespace-nowrap ${
              current.id === t.id ? 'btn-3d-pink' : 'text-pink-900/75 hover:bg-white/70'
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

      {/* Interactive Stage */}
      <div className="bg-white rounded-[2rem] border-4 border-[#FFC7DC] shadow-lg p-6 sm:p-10 space-y-6">
        {current.id === 'updown' && (
          <div className="relative h-80 sm:h-96 rounded-[1.75rem] bg-gradient-to-b from-[#E0F2FE] to-[#DCFCE7] flex flex-col items-center justify-center overflow-hidden border-2 border-white">
            {/* Cat ON chair */}
            <button
              type="button"
              onClick={() => handlePick('a')}
              className={`relative z-10 -mb-3 p-3 rounded-full cursor-pointer transition-transform hover:scale-110 ${
                solved && current.target === 'a' ? 'ring-4 ring-emerald-400 bg-white/80 animate-wiggle-happy' : ''
              }`}
              aria-label="Chú mèo trên chiếc ghế"
            >
              <span className="text-7xl sm:text-8xl leading-none select-none">🐱</span>
            </button>

            {/* Chair / table top */}
            <div className="w-56 sm:w-72 h-6 bg-[#D97706] rounded-full shadow-md border-2 border-[#92400E]" />
            <div className="flex justify-between w-48 sm:w-60 h-28 sm:h-32">
              <div className="w-5 h-full bg-[#B45309] rounded-b-xl" />
              {/* Ball UNDER chair */}
              <button
                type="button"
                onClick={() => handlePick('b')}
                className={`self-end mb-1 p-2 rounded-full cursor-pointer transition-transform hover:scale-110 ${
                  solved && current.target === 'b' ? 'ring-4 ring-emerald-400 bg-white/80 animate-wiggle-happy' : ''
                }`}
                aria-label="Quả bóng dưới chiếc ghế"
              >
                <span className="text-6xl sm:text-7xl leading-none select-none">⚽</span>
              </button>
              <div className="w-5 h-full bg-[#B45309] rounded-b-xl" />
            </div>
          </div>
        )}

        {current.id === 'leftright' && (
          <div className="relative h-80 sm:h-96 rounded-[1.75rem] bg-gradient-to-b from-[#E0F2FE] via-[#F0FDF4] to-[#BBF7D0] flex items-end justify-around px-4 sm:px-10 pb-8 border-2 border-white">
            {/* Bunny on LEFT of tree */}
            <button
              type="button"
              onClick={() => handlePick('a')}
              className={`flex flex-col items-center p-3 rounded-3xl cursor-pointer transition-transform hover:scale-110 ${
                solved && current.target === 'a' ? 'ring-4 ring-emerald-400 bg-white/80 animate-wiggle-happy' : 'bg-white/40'
              }`}
              aria-label="Chú thỏ bên trái"
            >
              <span className="text-7xl sm:text-8xl leading-none">🐰</span>
              <span className="font-display font-bold text-slate-700 mt-2">Trái</span>
            </button>

            <div className="flex flex-col items-center">
              <span className="text-8xl sm:text-[6.5rem] leading-none">🌳</span>
              <span className="text-sm font-bold text-emerald-800 mt-2">Cái cây</span>
            </div>

            {/* Bear on RIGHT of house */}
            <button
              type="button"
              onClick={() => handlePick('b')}
              className={`flex flex-col items-center p-3 rounded-3xl cursor-pointer transition-transform hover:scale-110 ${
                solved && current.target === 'b' ? 'ring-4 ring-emerald-400 bg-white/80 animate-wiggle-happy' : 'bg-white/40'
              }`}
              aria-label="Chú gấu bên phải"
            >
              <span className="text-7xl sm:text-8xl leading-none">🐻</span>
              <span className="font-display font-bold text-slate-700 mt-2">Phải</span>
            </button>
          </div>
        )}

        {current.id === 'frontback' && (
          <div className="relative h-80 sm:h-96 rounded-[1.75rem] bg-gradient-to-b from-[#DBEAFE] to-[#BBF7D0] flex items-end justify-center pb-8 border-2 border-white overflow-hidden">
            <div className="relative flex items-end justify-center w-80 h-64">
              {/* Bunny peeking BEHIND tree */}
              <button
                type="button"
                onClick={() => handlePick('b')}
                className={`absolute left-8 bottom-24 z-0 p-2 rounded-full cursor-pointer transition-transform hover:scale-110 ${
                  solved ? 'ring-4 ring-emerald-400 bg-white/90 -translate-x-4' : ''
                }`}
                aria-label="Chú thỏ phía sau cây"
              >
                <span className="text-6xl sm:text-7xl leading-none">🐰</span>
              </button>

              {/* Big tree in middle */}
              <span className="relative z-10 text-[9.5rem] sm:text-[11rem] leading-none pointer-events-none select-none">
                🌳
              </span>

              {/* Puppy standing IN FRONT of tree */}
              <button
                type="button"
                onClick={() => handlePick('a')}
                className="relative z-20 -ml-24 mb-0 p-2 rounded-full cursor-pointer transition-transform hover:scale-110"
                aria-label="Chú cún phía trước cây"
              >
                <span className="text-7xl sm:text-8xl leading-none">🐶</span>
              </button>
            </div>
          </div>
        )}

        {current.id === 'inout' && (
          <div className="relative h-80 sm:h-96 rounded-[1.75rem] bg-gradient-to-b from-[#FEF9C3] to-[#FFEDD5] flex flex-col sm:flex-row items-center justify-around gap-8 px-6 border-2 border-white">
            {/* Draggable/tappable ball */}
            {!ballInBox && (
              <button
                type="button"
                draggable
                onDragStart={(e) => e.dataTransfer.setData('text/plain', 'ball')}
                onClick={() => {
                  playPop(soundEnabled);
                  handlePick('a');
                }}
                className="flex flex-col items-center gap-2 p-4 rounded-3xl bg-white shadow-md cursor-pointer hover:scale-110 transition-transform"
              >
                <span className="text-7xl sm:text-8xl leading-none">🏀</span>
                <span className="font-display font-bold text-slate-700">Chạm quả bóng</span>
              </button>
            )}

            {/* Open Toy Box */}
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handlePick('a');
              }}
              onClick={() => handlePick('a')}
              className={`relative w-48 h-40 rounded-b-3xl rounded-t-lg border-4 flex flex-col items-center justify-center cursor-pointer transition-all ${
                ballInBox
                  ? 'bg-[#DCFCE7] border-[#22C55E]'
                  : 'bg-[#FDE68A] border-[#D97706] hover:scale-105'
              }`}
            >
              <span className="text-7xl leading-none transition-all duration-300">
                {ballInBox ? '🏀' : '📦'}
              </span>
              <span className="font-display font-bold text-amber-900 mt-2">
                {ballInBox ? 'Ở trong hộp!' : 'Chiếc hộp'}
              </span>
            </div>
          </div>
        )}

        {current.id === 'tallshort' && (
          <div className="relative h-80 sm:h-96 rounded-[1.75rem] bg-gradient-to-b from-[#E0F2FE] to-[#DCFCE7] flex items-end justify-around px-6 pb-8 border-2 border-white">
            <button
              type="button"
              onClick={() => handlePick('a')}
              className={`flex flex-col items-center p-4 rounded-3xl cursor-pointer transition-transform hover:scale-105 ${
                solved && current.target === 'a' ? 'ring-4 ring-emerald-400 bg-white/80 animate-wiggle-happy' : 'bg-white/40'
              }`}
            >
              <span className="text-[7.5rem] sm:text-[9rem] leading-none">🦒</span>
              <span className="font-display font-bold text-lg text-slate-700 mt-2">Cao</span>
            </button>

            <button
              type="button"
              onClick={() => handlePick('b')}
              className="flex flex-col items-center p-4 rounded-3xl bg-white/40 cursor-pointer transition-transform hover:scale-105"
            >
              <span className="text-5xl sm:text-6xl leading-none">🐥</span>
              <span className="font-display font-bold text-lg text-slate-700 mt-2">Thấp</span>
            </button>
          </div>
        )}

        {current.id === 'nearfar' && (
          <div className="relative h-80 sm:h-96 rounded-[1.75rem] bg-gradient-to-b from-[#DBEAFE] via-[#E0F2FE] to-[#BBF7D0] overflow-hidden border-2 border-white">
            {/* Far bird */}
            <button
              type="button"
              onClick={() => handlePick('b')}
              className="absolute top-10 right-10 sm:right-20 p-3 rounded-full bg-white/40 cursor-pointer hover:scale-110 transition-transform"
              aria-label="Chú chim ở xa"
            >
              <span className="text-4xl leading-none">🐦</span>
            </button>

            {/* House */}
            <div className="absolute bottom-8 left-8 sm:left-16 text-[6.5rem] sm:text-[8rem] leading-none pointer-events-none select-none">
              🏠
            </div>

            {/* Bear near the house */}
            <button
              type="button"
              onClick={() => handlePick('a')}
              className={`absolute bottom-8 left-36 sm:left-52 p-3 rounded-3xl cursor-pointer transition-transform hover:scale-110 ${
                solved && current.target === 'a' ? 'ring-4 ring-emerald-400 bg-white/80 animate-wiggle-happy' : 'bg-white/50'
              }`}
              aria-label="Bạn gấu đứng gần nhà"
            >
              <span className="text-7xl sm:text-8xl leading-none">🐻</span>
            </button>
          </div>
        )}

        {solved && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setSceneIdx((i) => (i + 1) % SCENES.length)}
              className="btn-3d-amber font-display font-bold text-xl px-8 py-3.5 rounded-full flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-5 h-5" />
              <span>Thử thách tiếp theo</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
