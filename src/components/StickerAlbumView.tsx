import React from 'react';
import { ArrowLeft, Lock, Star } from 'lucide-react';
import { LearningProgress, STICKERS } from '../lib/types';
import { StickerSvg } from './CartoonArt';
import { BoboHelper } from './BoboHelper';
import { playPop, playTap, speakVi } from '../lib/sound';

export function StickerAlbumView({
  progress,
  onBack,
}: {
  progress: LearningProgress;
  onBack: () => void;
}) {
  const nextSticker = STICKERS.find((s) => progress.stars < s.requiredStars);
  const progressInTier = progress.stars % 5;

  return (
    <div className="space-y-7 pb-16 animate-pop-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            playTap(progress.soundEnabled);
            onBack();
          }}
          className="btn-3d-white font-display font-bold text-base px-5 py-2.5 rounded-full flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Về trang chủ</span>
        </button>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#B45309]">
          Bộ Sưu Tập Sticker
        </h1>
      </div>

      <BoboHelper
        message={
          nextSticker
            ? `Boo đã có ${progress.stars} ngôi sao rồi! Chỉ cần thêm ${nextSticker.requiredStars - progress.stars} ngôi sao nữa là mở khóa ${nextSticker.name}!`
            : 'Wow! Boo đã mở khóa trọn bộ sticker hoạt hình của Vương Quốc Bé Yêu rồi!'
        }
        mood="cheer"
        onSpeak={() =>
          speakVi(
            nextSticker
              ? `Boo đã có ${progress.stars} ngôi sao. Cần thêm ${nextSticker.requiredStars - progress.stars} ngôi sao để mở khóa ${nextSticker.name}`
              : 'Tuyệt vời! Boo đã sưu tập đủ tất cả sticker rồi!',
            progress.soundEnabled,
          )
        }
      />

      {/* Star meter to next sticker (every 5 stars = 1 sticker!) */}
      <div className="bg-white rounded-[2rem] border-4 border-[#FDE047] shadow-md p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#FEF9C3] flex items-center justify-center">
            <Star className="w-9 h-9 text-amber-400 fill-amber-400" />
          </div>
          <div>
            <p className="font-display font-extrabold text-2xl text-slate-800 tabular-nums">
              {progress.stars} Ngôi Sao
            </p>
            <p className="font-semibold text-slate-500 text-sm sm:text-base">
              Cứ đủ 5 ngôi sao bé mở khóa thêm 1 sticker đáng yêu
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {Array.from({ length: 5 }, (_, i) => {
            const filled = !nextSticker || i < progressInTier;
            return (
              <div
                key={i}
                className={`w-11 h-11 rounded-2xl flex items-center justify-center border-2 transition-all ${
                  filled
                    ? 'bg-[#FEF08A] border-[#EAB308] scale-105'
                    : 'bg-slate-50 border-dashed border-slate-300'
                }`}
              >
                <Star
                  className={`w-6 h-6 ${
                    filled ? 'text-amber-500 fill-amber-400' : 'text-slate-300'
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Stickers Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
        {STICKERS.map((sticker) => {
          const unlocked =
            progress.unlockedStickers.includes(sticker.id) ||
            progress.stars >= sticker.requiredStars;
          return (
            <button
              key={sticker.id}
              type="button"
              onClick={() => {
                if (unlocked) {
                  playPop(progress.soundEnabled);
                  speakVi(sticker.name, progress.soundEnabled);
                } else {
                  playTap(progress.soundEnabled);
                  speakVi(`Cần ${sticker.requiredStars} ngôi sao để mở ${sticker.name}`, progress.soundEnabled);
                }
              }}
              className={`rounded-[2rem] border-4 p-5 flex flex-col items-center text-center gap-3 transition-all cursor-pointer ${
                unlocked
                  ? 'border-white shadow-md hover:-translate-y-1'
                  : 'bg-slate-50 border-dashed border-slate-200 opacity-75'
              }`}
              style={{ backgroundColor: unlocked ? sticker.bg : undefined }}
            >
              <div className="w-24 h-24 rounded-full bg-white/85 flex items-center justify-center shadow-inner">
                {unlocked ? (
                  <StickerSvg kind={sticker.kind} className="w-18 h-18" />
                ) : (
                  <Lock className="w-9 h-9 text-slate-300" />
                )}
              </div>
              <div>
                <p className="font-display font-extrabold text-lg text-slate-800 leading-tight">
                  {sticker.name}
                </p>
                <p className="font-semibold text-xs text-slate-500 mt-1">
                  {unlocked ? 'Đã mở khóa' : `${sticker.requiredStars} ngôi sao`}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
