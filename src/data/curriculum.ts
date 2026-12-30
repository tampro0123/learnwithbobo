import { CountingKind } from '../components/CartoonArt';

export const NUMBER_WORDS: Record<number, string> = {
  1: 'Một',
  2: 'Hai',
  3: 'Ba',
  4: 'Bốn',
  5: 'Năm',
  6: 'Sáu',
  7: 'Bảy',
  8: 'Tám',
  9: 'Chín',
  10: 'Mười',
  11: 'Mười một',
  12: 'Mười hai',
  13: 'Mười ba',
  14: 'Mười bốn',
  15: 'Mười lăm',
  16: 'Mười sáu',
  17: 'Mười bảy',
  18: 'Mười tám',
  19: 'Mười chín',
  20: 'Hai mươi',
};

export const NUMBER_THEMES: Array<{ kind: CountingKind; name: string; color: string }> = [
  { kind: 'apple', name: 'quả táo', color: '#FFE4E6' },
  { kind: 'bunny', name: 'chú thỏ', color: '#FCE7F3' },
  { kind: 'star', name: 'ngôi sao', color: '#FEF9C3' },
  { kind: 'cat', name: 'chú mèo', color: '#FFEDD5' },
  { kind: 'strawberry', name: 'quả dâu', color: '#FFE4E6' },
  { kind: 'duck', name: 'chú vịt', color: '#FEF3C7' },
  { kind: 'fish', name: 'chú cá', color: '#E0F2FE' },
  { kind: 'flower', name: 'bông hoa', color: '#FCE7F3' },
  { kind: 'carrot', name: 'củ cà rốt', color: '#FFEDD5' },
  { kind: 'butterfly', name: 'chú bướm', color: '#EDE9FE' },
  { kind: 'cookie', name: 'chiếc bánh', color: '#FEF3C7' },
  { kind: 'balloon', name: 'quả bóng bay', color: '#DBEAFE' },
];

export interface ColorEntry {
  id: string;
  name: string;
  spoken: string;
  hex: string;
  lightBg: string;
  textColor: string;
  borderColor: string;
  items: Array<{ label: string; emoji: string }>;
}

export const COLORS_DATA: ColorEntry[] = [
  {
    id: 'red',
    name: 'Màu đỏ',
    spoken: 'Màu đỏ',
    hex: '#EF4444',
    lightBg: '#FEE2E2',
    textColor: '#991B1B',
    borderColor: '#FCA5A5',
    items: [
      { label: 'Quả táo đỏ', emoji: '🍎' },
      { label: 'Quả dâu tây', emoji: '🍓' },
      { label: 'Trái tim đỏ', emoji: '❤️' },
      { label: 'Bông hồng đỏ', emoji: '🌹' },
    ],
  },
  {
    id: 'yellow',
    name: 'Màu vàng',
    spoken: 'Màu vàng',
    hex: '#FACC15',
    lightBg: '#FEF9C3',
    textColor: '#854D0E',
    borderColor: '#FDE047',
    items: [
      { label: 'Ông mặt trời', emoji: '☀️' },
      { label: 'Quả chuối', emoji: '🍌' },
      { label: 'Ngôi sao vàng', emoji: '⭐' },
      { label: 'Chú vịt vàng', emoji: '🐤' },
    ],
  },
  {
    id: 'blue',
    name: 'Màu xanh dương',
    spoken: 'Màu xanh dương',
    hex: '#3B82F6',
    lightBg: '#DBEAFE',
    textColor: '#1E40AF',
    borderColor: '#93C5FD',
    items: [
      { label: 'Chú cá voi', emoji: '🐳' },
      { label: 'Quả bóng xanh', emoji: '🔵' },
      { label: 'Hạt mưa', emoji: '💧' },
      { label: 'Quả việt quất', emoji: '🫐' },
    ],
  },
  {
    id: 'green',
    name: 'Màu xanh lá',
    spoken: 'Màu xanh lá',
    hex: '#22C55E',
    lightBg: '#DCFCE7',
    textColor: '#166534',
    borderColor: '#86EFAC',
    items: [
      { label: 'Chiếc lá xanh', emoji: '🍃' },
      { label: 'Chú ếch xanh', emoji: '🐸' },
      { label: 'Cái cây xanh', emoji: '🌳' },
      { label: 'Quả lê xanh', emoji: '🍐' },
    ],
  },
  {
    id: 'orange',
    name: 'Màu cam',
    spoken: 'Màu cam',
    hex: '#F97316',
    lightBg: '#FFEDD5',
    textColor: '#9A3412',
    borderColor: '#FDBA74',
    items: [
      { label: 'Quả cam', emoji: '🍊' },
      { label: 'Củ cà rốt', emoji: '🥕' },
      { label: 'Quả bí ngô', emoji: '🎃' },
      { label: 'Chú cáo cam', emoji: '🦊' },
    ],
  },
  {
    id: 'purple',
    name: 'Màu tím',
    spoken: 'Màu tím',
    hex: '#A855F7',
    lightBg: '#F3E8FF',
    textColor: '#6B21A8',
    borderColor: '#D8B4FE',
    items: [
      { label: 'Chùm nho tím', emoji: '🍇' },
      { label: 'Quả cà tím', emoji: '🍆' },
      { label: 'Trái tim tím', emoji: '💜' },
      { label: 'Chiếc ô tím', emoji: '☂️' },
    ],
  },
  {
    id: 'pink',
    name: 'Màu hồng',
    spoken: 'Màu hồng',
    hex: '#EC4899',
    lightBg: '#FCE7F3',
    textColor: '#9D174D',
    borderColor: '#F9A8D4',
    items: [
      { label: 'Hoa anh đào', emoji: '🌸' },
      { label: 'Chiếc nơ hồng', emoji: '🎀' },
      { label: 'Bạn lợn hồng', emoji: '🐷' },
      { label: 'Trái tim hồng', emoji: '💗' },
    ],
  },
  {
    id: 'white',
    name: 'Màu trắng',
    spoken: 'Màu trắng',
    hex: '#F8FAFC',
    lightBg: '#F1F5F9',
    textColor: '#334155',
    borderColor: '#CBD5E1',
    items: [
      { label: 'Đám mây trắng', emoji: '☁️' },
      { label: 'Bạn cừu trắng', emoji: '🐑' },
      { label: 'Bông tuyết', emoji: '❄️' },
      { label: 'Ly sữa trắng', emoji: '🥛' },
    ],
  },
  {
    id: 'black',
    name: 'Màu đen',
    spoken: 'Màu đen',
    hex: '#1E293B',
    lightBg: '#E2E8F0',
    textColor: '#0F172A',
    borderColor: '#94A3B8',
    items: [
      { label: 'Chú mèo đen', emoji: '🐈‍⬛' },
      { label: 'Cái mũ đen', emoji: '🎩' },
      { label: 'Quả bóng tròn', emoji: '⚫' },
      { label: 'Trái tim đen', emoji: '🖤' },
    ],
  },
  {
    id: 'brown',
    name: 'Màu nâu',
    spoken: 'Màu nâu',
    hex: '#92400E',
    lightBg: '#FEF3C7',
    textColor: '#78350F',
    borderColor: '#D97706',
    items: [
      { label: 'Bạn gấu nâu', emoji: '🐻' },
      { label: 'Thanh sô cô la', emoji: '🍫' },
      { label: 'Chú khỉ nâu', emoji: '🐵' },
      { label: 'Hạt dẻ nâu', emoji: '🌰' },
    ],
  },
];

export interface LetterEntry {
  letter: string;
  word: string; // Always starts with the exact Vietnamese letter!
  phrase: string;
  emoji: string;
  bg: string;
  accent: string;
}

// 29 Vietnamese Alphabet Letters — Every example verified to match its FIRST letter
export const VIETNAMESE_ALPHABET: LetterEntry[] = [
  { letter: 'A', word: 'Áo', phrase: 'Chiếc áo xinh', emoji: '👕', bg: '#FEE2E2', accent: '#EF4444' },
  { letter: 'Ă', word: 'Ăn', phrase: 'Bé ăn ngon', emoji: '🍚', bg: '#FFEDD5', accent: '#F97316' },
  { letter: 'Â', word: 'Ấm', phrase: 'Cái ấm trà', emoji: '🫖', bg: '#FEF9C3', accent: '#CA8A04' },
  { letter: 'B', word: 'Bóng', phrase: 'Quả bóng tròn', emoji: '⚽', bg: '#DBEAFE', accent: '#2563EB' },
  { letter: 'C', word: 'Cá', phrase: 'Con cá bơi', emoji: '🐟', bg: '#DCFCE7', accent: '#16A34A' },
  { letter: 'D', word: 'Dê', phrase: 'Con dê vui', emoji: '🐐', bg: '#E0F2FE', accent: '#0284C7' },
  { letter: 'Đ', word: 'Đèn', phrase: 'Đèn lồng sáng', emoji: '🏮', bg: '#FCE7F3', accent: '#DB2777' },
  { letter: 'E', word: 'Em', phrase: 'Em bé cười', emoji: '👶', bg: '#F3E8FF', accent: '#9333EA' },
  { letter: 'Ê', word: 'Ếch', phrase: 'Con ếch xanh', emoji: '🐸', bg: '#DCFCE7', accent: '#15803D' },
  { letter: 'G', word: 'Gà', phrase: 'Con gà con', emoji: '🐥', bg: '#FEF9C3', accent: '#EAB308' },
  { letter: 'H', word: 'Hoa', phrase: 'Bông hoa hồng', emoji: '🌺', bg: '#FCE7F3', accent: '#EC4899' },
  { letter: 'I', word: 'In', phrase: 'In dấu chân', emoji: '🐾', bg: '#E0E7FF', accent: '#4F46E5' },
  { letter: 'K', word: 'Kem', phrase: 'Que kem mát', emoji: '🍦', bg: '#FFEDD5', accent: '#EA580C' },
  { letter: 'L', word: 'Lá', phrase: 'Chiếc lá xanh', emoji: '🍃', bg: '#DCFCE7', accent: '#16A34A' },
  { letter: 'M', word: 'Mèo', phrase: 'Con mèo kêu meo', emoji: '🐱', bg: '#FEF3C7', accent: '#D97706' },
  { letter: 'N', word: 'Nấm', phrase: 'Cây nấm đỏ', emoji: '🍄', bg: '#FEE2E2', accent: '#DC2626' },
  { letter: 'O', word: 'Ong', phrase: 'Con ong chăm', emoji: '🐝', bg: '#FEF9C3', accent: '#CA8A04' },
  { letter: 'Ô', word: 'Ô', phrase: 'Cái ô che mưa', emoji: '☂️', bg: '#EDE9FE', accent: '#7C3AED' },
  { letter: 'Ơ', word: 'Ớt', phrase: 'Quả ớt cay', emoji: '🌶️', bg: '#FEE2E2', accent: '#EF4444' },
  { letter: 'P', word: 'Pin', phrase: 'Viên pin nhỏ', emoji: '🔋', bg: '#E0F2FE', accent: '#0284C7' },
  { letter: 'Q', word: 'Quạt', phrase: 'Cái quạt mát', emoji: '🪭', bg: '#FCE7F3', accent: '#DB2777' },
  { letter: 'R', word: 'Rùa', phrase: 'Con rùa chậm', emoji: '🐢', bg: '#DCFCE7', accent: '#059669' },
  { letter: 'S', word: 'Sóc', phrase: 'Con sóc nâu', emoji: '🐿️', bg: '#FFEDD5', accent: '#C2410C' },
  { letter: 'T', word: 'Táo', phrase: 'Quả táo đỏ', emoji: '🍎', bg: '#FEE2E2', accent: '#E11D48' },
  { letter: 'U', word: 'Ủng', phrase: 'Đôi ủng mưa', emoji: '👢', bg: '#DBEAFE', accent: '#2563EB' },
  { letter: 'Ư', word: 'Ưng', phrase: 'Chim ưng bay', emoji: '🦅', bg: '#E2E8F0', accent: '#475569' },
  { letter: 'V', word: 'Vịt', phrase: 'Con vịt kêu', emoji: '🦆', bg: '#FEF9C3', accent: '#CA8A04' },
  { letter: 'X', word: 'Xe', phrase: 'Chiếc xe buýt', emoji: '🚌', bg: '#E0F2FE', accent: '#0284C7' },
  { letter: 'Y', word: 'Yếm', phrase: 'Cái yếm xinh', emoji: '🎀', bg: '#FCE7F3', accent: '#EC4899' },
];

export interface AnimalEntry {
  id: string;
  name: string;
  emoji: string;
  soundLabel: string;
  spokenSound: string;
  habitat: 'farm' | 'forest' | 'water';
  habitatLabel: string;
  fact: string;
  bg: string;
}

export const ANIMALS_DATA: AnimalEntry[] = [
  { id: 'dog', name: 'Con chó', emoji: '🐶', soundLabel: 'Gâu gâu!', spokenSound: 'Gâu gâu! Con chó sủa gâu gâu!', habitat: 'farm', habitatLabel: 'Sống gần nhà', fact: 'Bạn chó rất thích vẫy đuôi chào Boo!', bg: '#FEF3C7' },
  { id: 'cat', name: 'Con mèo', emoji: '🐱', soundLabel: 'Meo meo!', spokenSound: 'Meo meo! Con mèo kêu meo meo!', habitat: 'farm', habitatLabel: 'Sống gần nhà', fact: 'Bạn mèo thích tắm nắng và cuộn tròn ngủ ngon.', bg: '#FFEDD5' },
  { id: 'duck', name: 'Con vịt', emoji: '🦆', soundLabel: 'Cạp cạp!', spokenSound: 'Cạp cạp! Con vịt kêu cạp cạp!', habitat: 'water', habitatLabel: 'Sống dưới nước', fact: 'Bạn vịt bơi giỏi trên hồ nhờ đôi chân có màng.', bg: '#FEF9C3' },
  { id: 'cow', name: 'Con bò sữa', emoji: '🐮', soundLabel: 'Ụm bò!', spokenSound: 'Ụm bò! Con bò kêu ụm bò!', habitat: 'farm', habitatLabel: 'Trang trại xanh', fact: 'Bạn bò sữa cho Boo ly sữa thơm ngon mỗi ngày.', bg: '#F1F5F9' },
  { id: 'pig', name: 'Con heo', emoji: '🐷', soundLabel: 'Ủn ỉn!', spokenSound: 'Ủn ỉn! Con heo kêu ủn ỉn!', habitat: 'farm', habitatLabel: 'Trang trại xanh', fact: 'Bạn heo có chiếc mũi hồng xinh xắn lắm!', bg: '#FCE7F3' },
  { id: 'rooster', name: 'Con gà', emoji: '🐓', soundLabel: 'Ò ó o!', spokenSound: 'Ò ó o! Con gà trống gáy ò ó o!', habitat: 'farm', habitatLabel: 'Sống gần nhà', fact: 'Sáng sớm bạn gà gáy gọi mọi người thức dậy.', bg: '#FEE2E2' },
  { id: 'lion', name: 'Sư tử', emoji: '🦁', soundLabel: 'Gào!', spokenSound: 'Gào! Chú sư tử dũng mãnh!', habitat: 'forest', habitatLabel: 'Rừng xanh', fact: 'Sư tử có chiếc bờm vàng xù như ông mặt trời.', bg: '#FEF3C7' },
  { id: 'elephant', name: 'Con voi', emoji: '🐘', soundLabel: 'Tu tu!', spokenSound: 'Con voi có chiếc vòi thật dài!', habitat: 'forest', habitatLabel: 'Rừng xanh', fact: 'Bạn voi dùng chiếc vòi dài để uống nước và tắm mát.', bg: '#E0F2FE' },
  { id: 'monkey', name: 'Con khỉ', emoji: '🐵', soundLabel: 'Khẹc khẹc!', spokenSound: 'Bạn khỉ thích ăn chuối vàng!', habitat: 'forest', habitatLabel: 'Rừng xanh', fact: 'Bạn khỉ leo trèo thoăn thoắt trên cành cây cao.', bg: '#FFEDD5' },
  { id: 'frog', name: 'Con ếch', emoji: '🐸', soundLabel: 'Ộp ộp!', spokenSound: 'Ộp ộp! Con ếch xanh kêu ộp ộp!', habitat: 'water', habitatLabel: 'Ao hồ', fact: 'Bạn ếch xanh thích nhảy lên lá sen sau cơn mưa.', bg: '#DCFCE7' },
  { id: 'whale', name: 'Cá voi', emoji: '🐳', soundLabel: 'Phun nước!', spokenSound: 'Bạn cá voi sống ở đại dương xanh!', habitat: 'water', habitatLabel: 'Đại dương', fact: 'Cá voi là bạn động vật khổng lồ hiền lành dưới biển.', bg: '#DBEAFE' },
  { id: 'rabbit', name: 'Con thỏ', emoji: '🐰', soundLabel: 'Nhảy lon ton!', spokenSound: 'Bạn thỏ có đôi tai dài rất thích ăn cà rốt!', habitat: 'forest', habitatLabel: 'Bãi cỏ xanh', fact: 'Bạn thỏ nhảy thật cao và thích gặm cà rốt giòn.', bg: '#FCE7F3' },
];

export interface ShapeEntry {
  id: string;
  name: string;
  spoken: string;
  color: string;
  bg: string;
  exampleLabel: string;
  exampleEmoji: string;
  hint: string;
}

export const SHAPES_DATA: ShapeEntry[] = [
  { id: 'circle', name: 'Hình tròn', spoken: 'Hình tròn. Giống quả bóng và ông mặt trời.', color: '#EF4444', bg: '#FEE2E2', exampleLabel: 'Quả bóng tròn', exampleEmoji: '⚽', hint: 'Tròn xoe không có góc nhọn nào!' },
  { id: 'square', name: 'Hình vuông', spoken: 'Hình vuông. Có bốn cạnh bằng nhau.', color: '#3B82F6', bg: '#DBEAFE', exampleLabel: 'Hộp quà vuông', exampleEmoji: '🎁', hint: 'Có 4 cạnh dài bằng nhau nhé Boo!' },
  { id: 'triangle', name: 'Hình tam giác', spoken: 'Hình tam giác. Có ba cạnh xinh xắn.', color: '#EAB308', bg: '#FEF9C3', exampleLabel: 'Miếng bánh pizza', exampleEmoji: '🍕', hint: 'Có 3 cạnh và 3 góc nhọn xinh!' },
  { id: 'rectangle', name: 'Hình chữ nhật', spoken: 'Hình chữ nhật. Có hai cạnh dài và hai cạnh ngắn.', color: '#10B981', bg: '#DCFCE7', exampleLabel: 'Quyển sách', exampleEmoji: '📕', hint: 'Dài hơn hình vuông, giống quyển truyện của Boo!' },
  { id: 'star', name: 'Hình ngôi sao', spoken: 'Hình ngôi sao. Lấp lánh trên bầu trời đêm.', color: '#F59E0B', bg: '#FEF3C7', exampleLabel: 'Ngôi sao vàng', exampleEmoji: '⭐', hint: 'Tỏa sáng lấp lánh trên bầu trời!' },
  { id: 'heart', name: 'Hình trái tim', spoken: 'Hình trái tim. Biểu tượng của tình yêu thương.', color: '#EC4899', bg: '#FCE7F3', exampleLabel: 'Trái tim hồng', exampleEmoji: '💖', hint: 'Tình yêu thương của ba mẹ dành cho Boo!' },
  { id: 'oval', name: 'Hình bầu dục', spoken: 'Hình bầu dục. Giống quả trứng xinh xắn.', color: '#8B5CF6', bg: '#EDE9FE', exampleLabel: 'Quả trứng', exampleEmoji: '🥚', hint: 'Giống hình tròn nhưng hơi thuôn dài!' },
  { id: 'diamond', name: 'Hình thoi', spoken: 'Hình thoi. Giống chiếc diều bay trên trời.', color: '#06B6D4', bg: '#CFFAFE', exampleLabel: 'Chiếc diều xinh', exampleEmoji: '🪁', hint: 'Giống chiếc diều bay cao trong gió!' },
];

export interface HabitEntry {
  id: string;
  title: string;
  emoji: string;
  timeHint: string;
  spoken: string;
  goodChoice: string;
  goodEmoji: string;
  badChoice: string;
  badEmoji: string;
  praise: string;
  bg: string;
}

export const HABITS_DATA: HabitEntry[] = [
  {
    id: 'brush',
    title: 'Đánh răng sáng và tối',
    emoji: '🪥',
    timeHint: 'Mỗi sáng & trước khi ngủ',
    spoken: 'Buổi sáng ngủ dậy và buổi tối trước khi ngủ, Boo nên làm gì?',
    goodChoice: 'Đánh răng sạch bóng',
    goodEmoji: '😁',
    badChoice: 'Đi ngủ luôn không đánh răng',
    badEmoji: '🍬',
    praise: 'Răng của Boo lúc nào cũng trắng xinh thơm tho!',
    bg: '#E0F2FE',
  },
  {
    id: 'wash-hands',
    title: 'Rửa tay sạch bằng xà phòng',
    emoji: '🧼',
    timeHint: 'Trước khi ăn & sau khi chơi',
    spoken: 'Trước khi ăn cơm, bàn tay nhỏ của Boo cần làm gì?',
    goodChoice: 'Rửa tay với xà phòng',
    goodEmoji: '🫧',
    badChoice: 'Ăn ngay khi tay bẩn',
    badEmoji: '🙈',
    praise: 'Boo sạch sẽ quá, vi khuẩn chạy mất tiêu rồi!',
    bg: '#DCFCE7',
  },
  {
    id: 'tidy-toys',
    title: 'Cất gọn đồ chơi',
    emoji: '🧸',
    timeHint: 'Sau khi chơi xong',
    spoken: 'Chơi xong đồ chơi rồi, Boo làm gì để phòng gọn gàng?',
    goodChoice: 'Cất đồ chơi vào giỏ',
    goodEmoji: '🧺',
    badChoice: 'Bỏ vương vãi dưới sàn',
    badEmoji: '🌀',
    praise: 'Phòng của Boo gọn gàng và đáng yêu quá!',
    bg: '#FEF9C3',
  },
  {
    id: 'greet',
    title: 'Lễ phép chào hỏi',
    emoji: '👋',
    timeHint: 'Khi gặp ông bà, ba mẹ',
    spoken: 'Khi gặp người lớn hoặc ông bà, Boo nên làm gì?',
    goodChoice: 'Khoanh tay chào lễ phép',
    goodEmoji: '😊',
    badChoice: 'Quay mặt đi chỗ khác',
    badEmoji: '🙈',
    praise: 'Boo ngoan lắm! Ai cũng yêu quý bé Boo lễ phép!',
    bg: '#FCE7F3',
  },
  {
    id: 'drink-water',
    title: 'Uống đủ nước mỗi ngày',
    emoji: '💧',
    timeHint: 'Khi khát và sau khi chạy chơi',
    spoken: 'Khi Boo khát nước, đồ uống nào tốt cho sức khỏe nhất?',
    goodChoice: 'Uống nước lọc mát lành',
    goodEmoji: '🥛',
    badChoice: 'Chỉ uống nhiều nước ngọt',
    badEmoji: '🥤',
    praise: 'Uống nước lọc giúp Boo khỏe mạnh và tươi tắn!',
    bg: '#DBEAFE',
  },
  {
    id: 'veggies',
    title: 'Ăn rau củ và trái cây',
    emoji: '🥦',
    timeHint: 'Trong mỗi bữa ăn',
    spoken: 'Để cao lớn khỏe mạnh, Boo nên ăn gì mỗi ngày?',
    goodChoice: 'Ăn rau xanh và trái cây',
    goodEmoji: '🍎',
    badChoice: 'Chỉ ăn kẹo cả ngày',
    badEmoji: '🍭',
    praise: 'Boo ăn ngoan lắm! Cao lớn thật nhanh nhé Boo!',
    bg: '#ECFDF5',
  },
  {
    id: 'thank-you',
    title: 'Biết nói cảm ơn và xin lỗi',
    emoji: '💝',
    timeHint: 'Mỗi khi được giúp đỡ',
    spoken: 'Khi bạn tặng Boo một món quà, Boo nên nói gì?',
    goodChoice: 'Nói "Con cảm ơn ạ!"',
    goodEmoji: '🤗',
    badChoice: 'Cầm lấy rồi bỏ đi',
    badEmoji: '😐',
    praise: 'Lời nói hay làm trái tim ai cũng ấm áp đó Boo!',
    bg: '#FFE4E6',
  },
  {
    id: 'sleep',
    title: 'Đi ngủ đúng giờ',
    emoji: '😴',
    timeHint: 'Buổi tối khi trời khuya',
    spoken: 'Trời tối khuya rồi, bạn gấu và Boo nên làm gì?',
    goodChoice: 'Lên giường ngủ thật ngon',
    goodEmoji: '🌙',
    badChoice: 'Thức khuya xem điện thoại',
    badEmoji: '📱',
    praise: 'Chúc Boo ngủ ngon và mơ những giấc mơ đẹp nhé!',
    bg: '#EDE9FE',
  },
];
