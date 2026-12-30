import type { ThemeId } from './themes';

export type ModuleId =
  | 'home'
  | 'themes'
  | 'numbers'
  | 'math'
  | 'colors'
  | 'alphabet'
  | 'spatial'
  | 'thinking'
  | 'animals'
  | 'shapes'
  | 'habits'
  | 'stickers'
  | 'parents';

export type TopicId =
  | 'numbers'
  | 'math'
  | 'colors'
  | 'alphabet'
  | 'spatial'
  | 'thinking'
  | 'animals'
  | 'shapes'
  | 'habits';

export interface HistoryEntry {
  id: string;
  topic: TopicId;
  activity: string;
  starsEarned: number;
  completedAt: number;
}

export interface LearningProgress {
  stars: number;
  lessonsCompleted: number;
  totalMinutes: number;
  totalSeconds: number;
  unlockedStickers: string[];
  topicCompletions: Record<TopicId, number>;
  completedItems: Record<TopicId, string[]>;
  skillsPracticed: string[];
  history: HistoryEntry[];
  soundEnabled: boolean;
  musicEnabled: boolean;
  selectedTheme: ThemeId;
}

export interface StickerItem {
  id: string;
  name: string;
  subtitle: string;
  requiredStars: number;
  color: string;
  bg: string;
  kind:
    | 'bear'
    | 'bunny'
    | 'cat'
    | 'panda'
    | 'dino'
    | 'penguin'
    | 'rainbow'
    | 'star'
    | 'unicorn'
    | 'rocket';
}

export const ASSETS = {
  bobo: '/src/assets/images/bobo_mascot_1798613079053.jpg',
  heroBg: '/src/assets/images/hero_kingdom_bg_1798613080155.jpg',
  numbersArt: '/src/assets/images/card_numbers_art_1798613080141.jpg',
  mathArt: '/src/assets/images/card_math_art_1798613079454.jpg',
  colorsArt: '/src/assets/images/card_colors_art_1798613081020.jpg',
  alphabetArt: '/src/assets/images/card_alphabet_art_1798613079771.jpg',
};

export const CHILD_NAME = 'Boo';

export const PRAISE_MESSAGES = [
  'Wow! Boo giỏi quá!',
  'Tuyệt vời! Bé Boo làm đúng rồi!',
  'Bobo tự hào về Boo lắm!',
  'Hoan hô! Bé Boo thật thông minh!',
  'Xuất sắc luôn Boo ơi! Tặng Boo một ngôi sao nhé!',
];

export const ENCOURAGE_MESSAGES = [
  'Không sao đâu Boo ơi, mình thử lại nhé!',
  'Gần đúng rồi! Cố lên nào bé Boo!',
  'Chậm lại một chút rồi thử lại cùng Bobo nhé Boo!',
  'Bobo luôn cổ vũ Boo, mình làm lại nhé!',
];

export const TOPIC_TARGETS: Record<TopicId, number> = {
  numbers: 20,
  math: 10,
  colors: 10,
  alphabet: 29,
  spatial: 6,
  thinking: 6,
  animals: 12,
  shapes: 8,
  habits: 8,
};

export const TOPICS: Array<{
  id: TopicId;
  title: string;
  shortTitle: string;
  description: string;
  cardBg: string;
  accentBorder: string;
  barColor: string;
  btnClass: string;
  targetCount: number;
  image?: string;
}> = [
  {
    id: 'numbers',
    title: 'Boo học đếm số',
    shortTitle: 'Đếm số',
    description: 'Làm quen số 1 đến 20 cùng táo đỏ và bạn thỏ',
    cardBg: 'bg-[#E6F5FF]',
    accentBorder: 'border-[#B8E2FF]',
    barColor: 'bg-[#38BDF8]',
    btnClass: 'btn-3d-sky',
    targetCount: TOPIC_TARGETS.numbers,
    image: ASSETS.numbersArt,
  },
  {
    id: 'math',
    title: 'Boo học cộng trừ',
    shortTitle: 'Cộng trừ',
    description: 'Thêm bớt thật vui trong phạm vi 10',
    cardBg: 'bg-[#FFF0E2]',
    accentBorder: 'border-[#FFD5B0]',
    barColor: 'bg-[#FB923C]',
    btnClass: 'btn-3d-peach',
    targetCount: TOPIC_TARGETS.math,
    image: ASSETS.mathArt,
  },
  {
    id: 'colors',
    title: 'Boo khám phá màu sắc',
    shortTitle: 'Màu sắc',
    description: '10 sắc màu rực rỡ cùng chim cánh cụt họa sĩ',
    cardBg: 'bg-[#F3ECFF]',
    accentBorder: 'border-[#DDD0FF]',
    barColor: 'bg-[#A78BFA]',
    btnClass: 'btn-3d-lavender',
    targetCount: TOPIC_TARGETS.colors,
    image: ASSETS.colorsArt,
  },
  {
    id: 'alphabet',
    title: 'Boo làm quen chữ cái',
    shortTitle: 'Chữ cái',
    description: '29 chữ cái tiếng Việt A–Y dễ nhớ, có giọng đọc',
    cardBg: 'bg-[#E8FBF0]',
    accentBorder: 'border-[#B8F0D0]',
    barColor: 'bg-[#34D399]',
    btnClass: 'btn-3d-mint',
    targetCount: TOPIC_TARGETS.alphabet,
    image: ASSETS.alphabetArt,
  },
  {
    id: 'spatial',
    title: 'Boo học vị trí không gian',
    shortTitle: 'Vị trí',
    description: 'Trên – dưới, trái – phải, trong – ngoài trực quan',
    cardBg: 'bg-[#FFEAF2]',
    accentBorder: 'border-[#FFC7DC]',
    barColor: 'bg-[#F472B6]',
    btnClass: 'btn-3d-pink',
    targetCount: TOPIC_TARGETS.spatial,
  },
  {
    id: 'thinking',
    title: 'Boo rèn luyện tư duy',
    shortTitle: 'Tư duy',
    description: 'Tìm giống nhau, khác biệt, quy luật & trí nhớ',
    cardBg: 'bg-[#FFF9DB]',
    accentBorder: 'border-[#FFE899]',
    barColor: 'bg-[#FBBF24]',
    btnClass: 'btn-3d-amber',
    targetCount: TOPIC_TARGETS.thinking,
  },
  {
    id: 'animals',
    title: 'Boo khám phá con vật',
    shortTitle: 'Con vật',
    description: '12 bạn động vật, tiếng kêu và ngôi nhà của các bạn',
    cardBg: 'bg-[#ECFDF5]',
    accentBorder: 'border-[#A7F3D0]',
    barColor: 'bg-[#10B981]',
    btnClass: 'btn-3d-mint',
    targetCount: TOPIC_TARGETS.animals,
  },
  {
    id: 'shapes',
    title: 'Boo nhận biết hình khối',
    shortTitle: 'Hình khối',
    description: 'Hình tròn, vuông, tam giác, ngôi sao và đồ vật quanh Boo',
    cardBg: 'bg-[#EFF6FF]',
    accentBorder: 'border-[#BFDBFE]',
    barColor: 'bg-[#60A5FA]',
    btnClass: 'btn-3d-sky',
    targetCount: TOPIC_TARGETS.shapes,
  },
  {
    id: 'habits',
    title: 'Boo học thói quen tốt',
    shortTitle: 'Thói quen tốt',
    description: 'Đánh răng, rửa tay, dọn đồ chơi và lễ phép mỗi ngày',
    cardBg: 'bg-[#FFF1F2]',
    accentBorder: 'border-[#FECDD3]',
    barColor: 'bg-[#FB7185]',
    btnClass: 'btn-3d-pink',
    targetCount: TOPIC_TARGETS.habits,
  },
];

export const STICKERS: StickerItem[] = [
  { id: 'bobo-star', name: 'Gấu Bobo', subtitle: 'Bạn thân của bé', requiredStars: 0, color: '#D97706', bg: '#FEF3C7', kind: 'bear' },
  { id: 'bunny-hop', name: 'Thỏ Bông', subtitle: 'Mở khi đạt 5 sao', requiredStars: 5, color: '#EC4899', bg: '#FCE7F3', kind: 'bunny' },
  { id: 'cat-sunny', name: 'Mèo Miu', subtitle: 'Mở khi đạt 10 sao', requiredStars: 10, color: '#EA580C', bg: '#FFEDD5', kind: 'cat' },
  { id: 'panda-joy', name: 'Gấu Trúc', subtitle: 'Mở khi đạt 15 sao', requiredStars: 15, color: '#0F172A', bg: '#E2E8F0', kind: 'panda' },
  { id: 'dino-green', name: 'Khủng Long Xanh', subtitle: 'Mở khi đạt 20 sao', requiredStars: 20, color: '#059669', bg: '#D1FAE5', kind: 'dino' },
  { id: 'penguin-art', name: 'Chim Cánh Cụt', subtitle: 'Mở khi đạt 25 sao', requiredStars: 25, color: '#0284C7', bg: '#E0F2FE', kind: 'penguin' },
  { id: 'rainbow-magic', name: 'Cầu Vồng Kỳ Diệu', subtitle: 'Mở khi đạt 30 sao', requiredStars: 30, color: '#7C3AED', bg: '#EDE9FE', kind: 'rainbow' },
  { id: 'golden-star', name: 'Ngôi Sao Vàng', subtitle: 'Mở khi đạt 35 sao', requiredStars: 35, color: '#CA8A04', bg: '#FEF9C3', kind: 'star' },
  { id: 'unicorn-dream', name: 'Kỳ Lân Mơ Mộng', subtitle: 'Mở khi đạt 40 sao', requiredStars: 40, color: '#DB2777', bg: '#FCE7F3', kind: 'unicorn' },
  { id: 'rocket-sky', name: 'Tên Lửa Khám Phá', subtitle: 'Mở khi đạt 45 sao', requiredStars: 45, color: '#2563EB', bg: '#DBEAFE', kind: 'rocket' },
];
