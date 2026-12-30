import React, { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, Clock, RotateCcw, ShieldCheck, Star } from 'lucide-react';
import { LearningProgress, STICKERS, TOPICS, TopicId } from '../lib/types';
import { getTopicProgress } from '../lib/storage';

export function ParentDashboardView({
  progress,
  onBack,
  onReset,
  onOpenTopic,
}: {
  progress: LearningProgress;
  onBack: () => void;
  onReset: () => void;
  onOpenTopic: (topic: TopicId) => void;
}) {
  // Gentle adult gate so toddlers do not wander into settings/reset
  const [challenge] = useState(() => {
    const a = Math.floor(Math.random() * 4) + 6; // 6..9
    const b = Math.floor(Math.random() * 4) + 4; // 4..7
    return { a, b, answer: a + b };
  });
  const [unlocked, setUnlocked] = useState(false);
  const [input, setInput] = useState('');
  const [gateError, setGateError] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const recommendedTopic = useMemo(() => {
    const sorted = [...TOPICS].sort(
      (a, b) => (progress.topicCompletions[a.id] || 0) - (progress.topicCompletions[b.id] || 0),
    );
    return sorted[0];
  }, [progress.topicCompletions]);

  const totalMins = Math.max(1, Math.round(progress.totalSeconds / 60));
  const formattedTime =
    progress.totalSeconds < 60
      ? `${progress.totalSeconds} giây`
      : `${totalMins} phút`;

  const topicNameMap: Record<TopicId, string> = {
    numbers: 'Đếm số',
    math: 'Cộng trừ',
    colors: 'Màu sắc',
    alphabet: 'Chữ cái',
    spatial: 'Vị trí không gian',
    thinking: 'Tư duy',
    animals: 'Con vật',
    shapes: 'Hình khối',
    habits: 'Thói quen tốt',
  };

  if (!unlocked) {
    return (
      <div className="max-w-lg mx-auto py-12 space-y-6 animate-pop-in">
        <button
          type="button"
          onClick={onBack}
          className="btn-3d-white font-display font-bold text-base px-5 py-2.5 rounded-full flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Về trang chủ</span>
        </button>

        <div className="bg-white rounded-[2rem] border-2 border-slate-200 shadow-lg p-8 text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-[#E0F2FE] text-sky-600 flex items-center justify-center mx-auto">
            <ShieldCheck className="w-9 h-9" />
          </div>
          <h1 className="font-display font-extrabold text-2xl text-slate-800">
            Khu vực dành cho Ba Mẹ
          </h1>
          <p className="text-slate-600 font-semibold text-base">
            Để đảm bảo chỉ người lớn mở mục này, ba mẹ vui lòng trả lời phép tính sau:
          </p>
          <p className="font-display font-extrabold text-4xl text-sky-700 tabular-nums">
            {challenge.a} + {challenge.b} = ?
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (Number(input.trim()) === challenge.answer) {
                setUnlocked(true);
                setGateError(false);
              } else {
                setGateError(true);
                setInput('');
              }
            }}
            className="flex flex-col sm:flex-row gap-3 justify-center items-center"
          >
            <input
              type="number"
              inputMode="numeric"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Nhập kết quả"
              className="w-40 text-center font-display font-bold text-2xl px-4 py-3 rounded-2xl border-2 border-slate-300 focus:border-sky-500 focus:outline-none tabular-nums"
              autoFocus
            />
            <button
              type="submit"
              className="btn-3d-sky font-display font-bold text-lg px-7 py-3 rounded-2xl cursor-pointer"
            >
              Xác nhận
            </button>
          </form>
          {gateError && (
            <p className="text-rose-600 font-bold text-sm">
              Kết quả chưa đúng, ba mẹ vui lòng thử lại nhé.
            </p>
          )}
          <p className="text-xs text-slate-400 font-semibold pt-2">
            Mọi dữ liệu chỉ được lưu cục bộ trên thiết bị này (LocalStorage). Không thu thập thông tin cá nhân của trẻ.
          </p>
        </div>
      </div>
    );
  }

  const learnedTopicsCount = TOPICS.filter(
    (t) => (progress.topicCompletions[t.id] || 0) > 0,
  ).length;

  return (
    <div className="space-y-8 pb-16 animate-pop-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="btn-3d-white font-display font-bold text-base px-5 py-2.5 rounded-full flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Về khu vui chơi</span>
        </button>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-800">
          Báo Cáo Học Tập Của Bé Boo
        </h1>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <div className="bg-white rounded-3xl border border-slate-200 p-5 space-y-1 shadow-sm">
          <div className="flex items-center gap-2 text-slate-500 text-sm font-bold">
            <Clock className="w-4 h-4 text-sky-500" />
            <span>Tổng thời gian học</span>
          </div>
          <p className="font-display font-extrabold text-3xl text-slate-800 tabular-nums">
            {formattedTime}
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-5 space-y-1 shadow-sm">
          <div className="flex items-center gap-2 text-slate-500 text-sm font-bold">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>Bài học hoàn thành</span>
          </div>
          <p className="font-display font-extrabold text-3xl text-slate-800 tabular-nums">
            {progress.lessonsCompleted}
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-5 space-y-1 shadow-sm">
          <div className="flex items-center gap-2 text-slate-500 text-sm font-bold">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>Ngôi sao & Sticker</span>
          </div>
          <p className="font-display font-extrabold text-3xl text-slate-800 tabular-nums">
            {progress.stars} sao · {progress.unlockedStickers.length}/{STICKERS.length}
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-5 space-y-1 shadow-sm">
          <div className="flex items-center gap-2 text-slate-500 text-sm font-bold">
            <BookOpen className="w-4 h-4 text-purple-500" />
            <span>Chủ đề đã khám phá</span>
          </div>
          <p className="font-display font-extrabold text-3xl text-slate-800 tabular-nums">
            {learnedTopicsCount} / {TOPICS.length}
          </p>
        </div>
      </div>

      {/* Recommendation & Topic Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-[2rem] border border-slate-200 p-6 space-y-5 shadow-sm">
          <h2 className="font-display font-extrabold text-xl text-slate-800">
            Tiến độ theo 9 chủ đề của Boo
          </h2>
          <div className="space-y-4">
            {TOPICS.map((t) => {
              const tp = getTopicProgress(progress, t.id);
              return (
                <div key={t.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm font-bold">
                    <span className="text-slate-700">{t.title}</span>
                    <span className="text-slate-500 tabular-nums">
                      {tp.done}/{tp.total} bài ({tp.percent}%)
                    </span>
                  </div>
                  <div className="h-3.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${t.barColor} transition-all duration-300`}
                      style={{ width: `${tp.percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          {/* Next suggestion */}
          <div className="bg-[#E6F5FF] rounded-[2rem] border-2 border-[#B8E2FF] p-6 space-y-4">
            <h2 className="font-display font-extrabold text-xl text-sky-900">
              Gợi ý học tiếp theo
            </h2>
            <p className="text-sky-950/80 font-semibold text-base leading-relaxed">
              Hôm nay ba mẹ có thể cùng Boo khám phá chủ đề{' '}
              <strong>{recommendedTopic.title}</strong> để Boo phát triển toàn diện và cân bằng kỹ năng hơn nhé.
            </p>
            <button
              type="button"
              onClick={() => onOpenTopic(recommendedTopic.id)}
              className="btn-3d-sky font-display font-bold text-base px-6 py-3 rounded-full cursor-pointer"
            >
              Mở {recommendedTopic.shortTitle}
            </button>
          </div>

          {/* Skills Practiced */}
          <div className="bg-white rounded-[2rem] border border-slate-200 p-6 space-y-3 shadow-sm">
            <h2 className="font-display font-extrabold text-xl text-slate-800">
              Kỹ năng bé đã thực hành
            </h2>
            {progress.skillsPracticed.length === 0 ? (
              <p className="text-slate-500 text-sm font-semibold">
                Chưa có dữ liệu. Khi bé hoàn thành các bài học, kỹ năng sẽ tự động hiển thị ở đây.
              </p>
            ) : (
              <ul className="space-y-2 text-sm font-bold text-slate-700">
                {progress.skillsPracticed.map((skill) => (
                  <li key={skill} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* History */}
      <div className="bg-white rounded-[2rem] border border-slate-200 p-6 space-y-4 shadow-sm">
        <h2 className="font-display font-extrabold text-xl text-slate-800">
          Lịch sử học tập gần đây
        </h2>
        {progress.history.length === 0 ? (
          <p className="text-slate-500 font-semibold text-sm">
            Bé chưa hoàn thành hoạt động nào. Hãy cùng bé bắt đầu bài học đầu tiên nhé!
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {progress.history.slice(0, 12).map((item) => (
              <div key={item.id} className="py-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                <div>
                  <span className="font-bold text-slate-800">{item.activity}</span>
                  <span className="text-slate-400 mx-2">·</span>
                  <span className="text-slate-500 font-semibold">{topicNameMap[item.topic]}</span>
                </div>
                <span className="text-slate-500 font-semibold tabular-nums">
                  +{item.starsEarned} sao ·{' '}
                  {new Date(item.completedAt).toLocaleDateString('vi-VN')}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Reset local progress */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-200">
        <p className="text-xs sm:text-sm text-slate-500 font-semibold">
          Không quảng cáo · Không liên kết ngoài · Không thu thập dữ liệu cá nhân của trẻ.
        </p>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="flex items-center gap-2 text-sm font-bold text-rose-600 hover:text-rose-700 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Xóa tiến độ để học lại từ đầu</span>
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-slate-700">Ba mẹ chắc chắn muốn xóa?</span>
            <button
              type="button"
              onClick={() => {
                onReset();
                setConfirmReset(false);
              }}
              className="px-4 py-2 rounded-xl bg-rose-500 text-white text-sm font-bold cursor-pointer"
            >
              Xóa dữ liệu
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-sm font-bold cursor-pointer"
            >
              Hủy
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
