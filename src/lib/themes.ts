import { ASSETS } from './types';

export type ThemeId =
  | 'boo'
  | 'doraemon'
  | 'luffy'
  | 'zoro'
  | 'quan-vu'
  | 'dieu-thuyen'
  | 'baby-three'
  | 'hello-kitty'
  | 'princess'
  | 'sakura'
  | 'unicorn'
  | 'strawberry';

export type ThemeCategory = 'all' | 'favorite' | 'adventure' | 'cute';

export type ThemeMotif =
  | 'bear'
  | 'bell'
  | 'strawhat'
  | 'bamboo'
  | 'jade'
  | 'lantern'
  | 'plush'
  | 'bow'
  | 'crown'
  | 'sakura'
  | 'unicorn'
  | 'strawberry';

export interface ThemePalette {
  pageBg: string;
  blob1: string;
  blob2: string;
  blob3: string;
  headerBg: string;
  headerBorder: string;
  titleColor: string;
  accentColor: string;
  heroBg: string;
  heroBorder: string;
  heroOverlayFrom: string;
  heroOverlayVia: string;
  heroOverlayTo: string;
  heroPatternBg: string;
  ctaFrom: string;
  ctaTo: string;
  ctaShadow: string;
  ctaText: string;
  primaryFrom: string;
  primaryTo: string;
  primaryShadow: string;
  primaryText: string;
  cardBorder: string;
  cardSurface: string;
  progressGradient: string;
  footerBorder: string;
  swatches: [string, string, string, string];
}

export interface AppTheme {
  id: ThemeId;
  name: string;
  companionName: string;
  companionLabel: string;
  description: string;
  greetingHeadline: string;
  greetingSubline: string;
  greetingVoice: string;
  selectedVoice: string;
  categories: Exclude<ThemeCategory, 'all'>[];
  motif: ThemeMotif;
  avatarImage?: string;
  heroBgImage?: string;
  palette: ThemePalette;
}

export const THEME_CATEGORIES: Array<{ id: ThemeCategory; label: string }> = [
  { id: 'all', label: 'Tất cả' },
  { id: 'favorite', label: 'Nhân vật yêu thích' },
  { id: 'adventure', label: 'Phiêu lưu & Cổ trang' },
  { id: 'cute', label: 'Nữ tính & Dễ thương' },
];

export const APP_THEMES: AppTheme[] = [
  {
    id: 'boo',
    name: 'Boo & Bobo',
    companionName: 'Gấu Bobo',
    companionLabel: 'Gấu Bobo · Bạn của Boo',
    description: 'Màu kem nắng ấm, xanh trời pastel và hồng phấn nhẹ nhàng mặc định.',
    greetingHeadline: 'Hôm nay chúng mình cùng học nhé!',
    greetingSubline:
      'Bước vào thế giới cổ tích cùng chú gấu Bobo để đếm số, cộng trừ, màu sắc, chữ cái, con vật, hình khối và nhiều thói quen thật ngoan.',
    greetingVoice: 'Xin chào bé Boo! Hôm nay chúng mình cùng học nhé!',
    selectedVoice: 'Mình quay về chủ đề Boo và gấu Bobo rồi nè!',
    categories: ['favorite'],
    motif: 'bear',
    avatarImage: ASSETS.bobo,
    heroBgImage: ASSETS.heroBg,
    palette: {
      pageBg: '#FFFDF7',
      blob1: 'rgba(223, 242, 255, 0.65)',
      blob2: 'rgba(255, 228, 238, 0.6)',
      blob3: 'rgba(254, 249, 195, 0.55)',
      headerBg: 'rgba(255, 253, 247, 0.92)',
      headerBorder: '#F1EDE1',
      titleColor: '#2D3B55',
      accentColor: '#F97316',
      heroBg: '#DFF2FF',
      heroBorder: '#FFFFFF',
      heroOverlayFrom: 'rgba(255, 253, 247, 0.92)',
      heroOverlayVia: 'rgba(255, 253, 247, 0.80)',
      heroOverlayTo: 'rgba(223, 242, 255, 0.45)',
      heroPatternBg: 'linear-gradient(135deg, #DFF2FF 0%, #FFFDF7 50%, #FFE4EE 100%)',
      ctaFrom: '#FFD166',
      ctaTo: '#FFB703',
      ctaShadow: '#D98A00',
      ctaText: '#4A2C00',
      primaryFrom: '#7DD3FC',
      primaryTo: '#38BDF8',
      primaryShadow: '#0284C7',
      primaryText: '#FFFFFF',
      cardBorder: '#F1EDE1',
      cardSurface: '#FFFFFF',
      progressGradient: 'linear-gradient(90deg, #38BDF8 0%, #34D399 50%, #FBBF24 100%)',
      footerBorder: '#F1EDE1',
      swatches: ['#38BDF8', '#F472B6', '#FBBF24', '#FFFDF7'],
    },
  },
  {
    id: 'doraemon',
    name: 'Doraemon',
    companionName: 'Doraemon',
    companionLabel: 'Chú mèo máy chuông vàng',
    description: 'Sắc xanh da trời tươi sáng, túi thần kỳ trắng tinh và chuông vàng đỏ.',
    greetingHeadline: 'Mở túi thần kỳ cùng học nào Boo!',
    greetingSubline:
      'Cánh cửa thần kỳ đã mở ra thế giới số đếm, chữ cái và màu sắc rực rỡ. Hãy cùng chú mèo máy vui nhộn khám phá nhé!',
    greetingVoice: 'Xin chào bé Boo! Mở túi thần kỳ cùng học thật vui nhé!',
    selectedVoice: 'Đổi sang chủ đề Doraemon xanh da trời rồi nè bé Boo!',
    categories: ['favorite', 'adventure'],
    motif: 'bell',
    avatarImage: '/src/assets/images/theme_doraemon_buddy_1798615262274.jpg',
    palette: {
      pageBg: '#F0F9FF',
      blob1: 'rgba(56, 189, 248, 0.25)',
      blob2: 'rgba(254, 240, 138, 0.35)',
      blob3: 'rgba(254, 202, 202, 0.28)',
      headerBg: 'rgba(240, 249, 255, 0.92)',
      headerBorder: '#BAE6FD',
      titleColor: '#0369A1',
      accentColor: '#E11D48',
      heroBg: '#BAE6FD',
      heroBorder: '#FFFFFF',
      heroOverlayFrom: 'rgba(255, 255, 255, 0.94)',
      heroOverlayVia: 'rgba(240, 249, 255, 0.85)',
      heroOverlayTo: 'rgba(186, 230, 253, 0.55)',
      heroPatternBg: 'linear-gradient(135deg, #E0F2FE 0%, #FFFFFF 55%, #FEF9C3 100%)',
      ctaFrom: '#FDE047',
      ctaTo: '#FACC15',
      ctaShadow: '#CA8A04',
      ctaText: '#422006',
      primaryFrom: '#38BDF8',
      primaryTo: '#0EA5E9',
      primaryShadow: '#0369A1',
      primaryText: '#FFFFFF',
      cardBorder: '#BAE6FD',
      cardSurface: '#FFFFFF',
      progressGradient: 'linear-gradient(90deg, #0EA5E9 0%, #38BDF8 55%, #FACC15 100%)',
      footerBorder: '#BAE6FD',
      swatches: ['#0EA5E9', '#E11D48', '#FACC15', '#FFFFFF'],
    },
  },
  {
    id: 'luffy',
    name: 'Luffy',
    companionName: 'Luffy',
    companionLabel: 'Thuyền trưởng Mũ Rơm vui nhộn',
    description: 'Biển xanh ngọc lấp lánh, mũ rơm vàng rực và áo đỏ nhiệt huyết phiêu lưu.',
    greetingHeadline: 'Ra khơi săn ngôi sao tri thức nào!',
    greetingSubline:
      'Giong buồm trên biển xanh cùng mũ rơm vàng! Mỗi bài học hoàn thành sẽ giúp Boo nhận thêm ngôi sao kho báu lấp lánh.',
    greetingVoice: 'Xin chào bé Boo! Chúng mình cùng ra khơi học thật giỏi nhé!',
    selectedVoice: 'Lên tàu phiêu lưu với chủ đề Luffy rồi nè bé Boo!',
    categories: ['favorite', 'adventure'],
    motif: 'strawhat',
    avatarImage: '/src/assets/images/theme_luffy_captain_1798615262980.jpg',
    palette: {
      pageBg: '#FFFBEB',
      blob1: 'rgba(56, 189, 248, 0.25)',
      blob2: 'rgba(253, 224, 71, 0.35)',
      blob3: 'rgba(252, 165, 165, 0.28)',
      headerBg: 'rgba(255, 251, 235, 0.92)',
      headerBorder: '#FDE68A',
      titleColor: '#991B1B',
      accentColor: '#DC2626',
      heroBg: '#CCFBF1',
      heroBorder: '#FEF08A',
      heroOverlayFrom: 'rgba(255, 253, 245, 0.94)',
      heroOverlayVia: 'rgba(254, 249, 195, 0.8)',
      heroOverlayTo: 'rgba(186, 230, 253, 0.6)',
      heroPatternBg: 'linear-gradient(135deg, #FEF3C7 0%, #FFFBEB 45%, #CCFBF1 100%)',
      ctaFrom: '#F87171',
      ctaTo: '#DC2626',
      ctaShadow: '#991B1B',
      ctaText: '#FFFFFF',
      primaryFrom: '#FCD34D',
      primaryTo: '#F59E0B',
      primaryShadow: '#B45309',
      primaryText: '#451A03',
      cardBorder: '#FDE68A',
      cardSurface: '#FFFFFF',
      progressGradient: 'linear-gradient(90deg, #DC2626 0%, #F59E0B 55%, #06B6D4 100%)',
      footerBorder: '#FDE68A',
      swatches: ['#DC2626', '#F59E0B', '#0EA5E9', '#FFFBEB'],
    },
  },
  {
    id: 'zoro',
    name: 'Zoro',
    companionName: 'Zoro',
    companionLabel: 'Bạn nhỏ rừng trúc xanh mát',
    description: 'Xanh ngọc rừng trúc dịu mắt, điểm nhấn đai đỏ và vàng tre thanh lịch.',
    greetingHeadline: 'Kiên trì mỗi ngày cùng Boo nhé!',
    greetingSubline:
      'Trong khu rừng trúc xanh dịu êm, chúng mình cùng rèn trí nhớ, đếm số và tư duy thật bình tĩnh và giỏi giang nào.',
    greetingVoice: 'Xin chào bé Boo! Hôm nay mình chăm chỉ học cùng nhau nhé!',
    selectedVoice: 'Chuyển sang chủ đề Zoro xanh rừng trúc rồi nè bé Boo!',
    categories: ['favorite', 'adventure'],
    motif: 'bamboo',
    avatarImage: '/src/assets/images/theme_zoro_swordsman_1798615262560.jpg',
    palette: {
      pageBg: '#F0FDF4',
      blob1: 'rgba(52, 211, 153, 0.25)',
      blob2: 'rgba(134, 239, 172, 0.3)',
      blob3: 'rgba(254, 240, 138, 0.28)',
      headerBg: 'rgba(240, 253, 244, 0.92)',
      headerBorder: '#BBF7D0',
      titleColor: '#065F46',
      accentColor: '#B91C1C',
      heroBg: '#DCFCE7',
      heroBorder: '#FFFFFF',
      heroOverlayFrom: 'rgba(255, 255, 255, 0.92)',
      heroOverlayVia: 'rgba(240, 253, 244, 0.84)',
      heroOverlayTo: 'rgba(167, 243, 208, 0.5)',
      heroPatternBg: 'linear-gradient(135deg, #D1FAE5 0%, #F0FDF4 55%, #FEF9C3 100%)',
      ctaFrom: '#34D399',
      ctaTo: '#059669',
      ctaShadow: '#065F46',
      ctaText: '#FFFFFF',
      primaryFrom: '#4ADE80',
      primaryTo: '#16A34A',
      primaryShadow: '#15803D',
      primaryText: '#FFFFFF',
      cardBorder: '#BBF7D0',
      cardSurface: '#FFFFFF',
      progressGradient: 'linear-gradient(90deg, #059669 0%, #34D399 60%, #FACC15 100%)',
      footerBorder: '#BBF7D0',
      swatches: ['#059669', '#34D399', '#B91C1C', '#F0FDF4'],
    },
  },
  {
    id: 'quan-vu',
    name: 'Quan Vũ',
    companionName: 'Quan Vũ',
    companionLabel: 'Dũng tướng áo xanh nghĩa khí',
    description: 'Sắc xanh ngọc bích cổ phong, viền vàng hoàng kim và đỏ chu sa trang nhã.',
    greetingHeadline: 'Cùng học hay, giữ đức tốt nhé Boo!',
    greetingSubline:
      'Khoác lên sắc xanh ngọc bích và vàng son ấm áp, chúng mình cùng rèn luyện sự tập trung, chữ đẹp và thói quen lễ phép nhé.',
    greetingVoice: 'Xin chào bé Boo! Chúc Boo một ngày học tập thật giỏi và lễ phép!',
    selectedVoice: 'Chuyển sang chủ đề Quan Vũ oai phong rồi nè bé Boo!',
    categories: ['adventure'],
    motif: 'jade',
    palette: {
      pageBg: '#F4F9F4',
      blob1: 'rgba(16, 185, 129, 0.2)',
      blob2: 'rgba(245, 158, 11, 0.22)',
      blob3: 'rgba(220, 38, 38, 0.14)',
      headerBg: 'rgba(244, 249, 244, 0.94)',
      headerBorder: '#C6DEC8',
      titleColor: '#14532D',
      accentColor: '#B45309',
      heroBg: '#DCFCE7',
      heroBorder: '#FDE68A',
      heroOverlayFrom: 'rgba(255, 253, 247, 0.94)',
      heroOverlayVia: 'rgba(240, 253, 244, 0.86)',
      heroOverlayTo: 'rgba(254, 243, 199, 0.55)',
      heroPatternBg: 'linear-gradient(135deg, #DCFCE7 0%, #FFFBEB 60%, #FEE2E2 100%)',
      ctaFrom: '#10B981',
      ctaTo: '#047857',
      ctaShadow: '#064E3B',
      ctaText: '#FFFFFF',
      primaryFrom: '#FBBF24',
      primaryTo: '#D97706',
      primaryShadow: '#92400E',
      primaryText: '#FFFFFF',
      cardBorder: '#D1E7D3',
      cardSurface: '#FFFFFF',
      progressGradient: 'linear-gradient(90deg, #047857 0%, #D97706 55%, #DC2626 100%)',
      footerBorder: '#C6DEC8',
      swatches: ['#047857', '#D97706', '#B91C1C', '#FFFBEB'],
    },
  },
  {
    id: 'dieu-thuyen',
    name: 'Điêu Thuyền',
    companionName: 'Điêu Thuyền',
    companionLabel: 'Nàng tiên hoa đào đèn lồng',
    description: 'Hồng phấn cánh sen dịu dàng, lụa kem và ánh vàng đèn lồng cổ trang.',
    greetingHeadline: 'Dạo vườn hoa đèn lồng học cùng Boo!',
    greetingSubline:
      'Dưới tán hoa nở rộ và ánh đèn lồng lung linh, chúng mình cùng khám phá sắc màu, chữ cái tiếng Việt và những bài học đáng yêu.',
    greetingVoice: 'Xin chào bé Boo xinh xắn! Mình cùng học dưới vườn hoa nhé!',
    selectedVoice: 'Chuyển sang chủ đề Điêu Thuyền thơ mộng rồi nè bé Boo!',
    categories: ['favorite', 'adventure', 'cute'],
    motif: 'lantern',
    avatarImage: '/src/assets/images/theme_dieu_thuyen_princess_1798615264304.jpg',
    palette: {
      pageBg: '#FFF5F8',
      blob1: 'rgba(244, 114, 182, 0.22)',
      blob2: 'rgba(253, 224, 71, 0.26)',
      blob3: 'rgba(216, 180, 254, 0.26)',
      headerBg: 'rgba(255, 245, 248, 0.92)',
      headerBorder: '#FBCFE8',
      titleColor: '#9D174D',
      accentColor: '#D97706',
      heroBg: '#FCE7F3',
      heroBorder: '#FDE68A',
      heroOverlayFrom: 'rgba(255, 251, 253, 0.94)',
      heroOverlayVia: 'rgba(252, 231, 243, 0.84)',
      heroOverlayTo: 'rgba(254, 243, 199, 0.55)',
      heroPatternBg: 'linear-gradient(135deg, #FCE7F3 0%, #FFF7ED 55%, #F3E8FF 100%)',
      ctaFrom: '#F472B6',
      ctaTo: '#DB2777',
      ctaShadow: '#9D174D',
      ctaText: '#FFFFFF',
      primaryFrom: '#FCD34D',
      primaryTo: '#F59E0B',
      primaryShadow: '#B45309',
      primaryText: '#451A03',
      cardBorder: '#FBCFE8',
      cardSurface: '#FFFFFF',
      progressGradient: 'linear-gradient(90deg, #DB2777 0%, #F472B6 55%, #FBBF24 100%)',
      footerBorder: '#FBCFE8',
      swatches: ['#DB2777', '#FBCFE8', '#F59E0B', '#FFF5F8'],
    },
  },
  {
    id: 'baby-three',
    name: 'Baby Three',
    companionName: 'Baby Three',
    companionLabel: 'Bạn thỏ bông mắt sao siêu cute',
    description: 'Bạc hà kem sữa, hồng má đào và tím lavender mềm mại như gấu bông.',
    greetingHeadline: 'Hôm nay mình học vui như mở hộp quà!',
    greetingSubline:
      'Cùng bạn thỏ bông Baby Three mắt lấp lánh ôm gối sao khám phá 9 góc vui chơi thật êm ái và đáng yêu nhé!',
    greetingVoice: 'Xin chào bé Boo! Hôm nay mình học vui cùng thỏ bông Baby Three nhé!',
    selectedVoice: 'Chuyển sang chủ đề Baby Three dễ thương rồi nè bé Boo!',
    categories: ['favorite', 'cute'],
    motif: 'plush',
    avatarImage: '/src/assets/images/theme_babythree_plush_1798615263951.jpg',
    palette: {
      pageBg: '#F4FBF8',
      blob1: 'rgba(167, 243, 208, 0.45)',
      blob2: 'rgba(251, 207, 232, 0.45)',
      blob3: 'rgba(221, 214, 254, 0.45)',
      headerBg: 'rgba(244, 251, 248, 0.92)',
      headerBorder: '#CCEFE0',
      titleColor: '#0F766E',
      accentColor: '#DB2777',
      heroBg: '#DCFCE7',
      heroBorder: '#FFFFFF',
      heroOverlayFrom: 'rgba(255, 255, 255, 0.92)',
      heroOverlayVia: 'rgba(244, 251, 248, 0.85)',
      heroOverlayTo: 'rgba(252, 231, 243, 0.55)',
      heroPatternBg: 'linear-gradient(135deg, #DCFCE7 0%, #FFF7ED 50%, #F3E8FF 100%)',
      ctaFrom: '#5EEAD4',
      ctaTo: '#14B8A6',
      ctaShadow: '#0F766E',
      ctaText: '#FFFFFF',
      primaryFrom: '#F9A8D4',
      primaryTo: '#EC4899',
      primaryShadow: '#BE185D',
      primaryText: '#FFFFFF',
      cardBorder: '#D5F0E5',
      cardSurface: '#FFFFFF',
      progressGradient: 'linear-gradient(90deg, #2DD4BF 0%, #F9A8D4 50%, #A78BFA 100%)',
      footerBorder: '#CCEFE0',
      swatches: ['#2DD4BF', '#F9A8D4', '#C4B5FD', '#FEF3C7'],
    },
  },
  {
    id: 'hello-kitty',
    name: 'Hello Kitty',
    companionName: 'Hello Kitty',
    companionLabel: 'Cô mèo trắng nơ đỏ dễ thương',
    description: 'Hồng sữa dâu ngọt ngào, trắng kem mịn và nơ đỏ rực rỡ kinh điển.',
    greetingHeadline: 'Cùng học ngoan với nơ đỏ xinh xắn!',
    greetingSubline:
      'Thế giới sữa dâu ngập tràn trái tim, chấm bi trắng và những quả dâu tươi ngon đang chờ bé Boo vào chơi đấy!',
    greetingVoice: 'Xin chào bé Boo đáng yêu! Cùng học thật vui với Hello Kitty nhé!',
    selectedVoice: 'Chuyển sang chủ đề Hello Kitty nơ đỏ xinh xắn rồi nè bé Boo!',
    categories: ['favorite', 'cute'],
    motif: 'bow',
    avatarImage: '/src/assets/images/theme_hellokitty_cute_1798615265301.jpg',
    palette: {
      pageBg: '#FFF5F7',
      blob1: 'rgba(251, 207, 232, 0.55)',
      blob2: 'rgba(254, 202, 202, 0.4)',
      blob3: 'rgba(254, 249, 195, 0.45)',
      headerBg: 'rgba(255, 245, 247, 0.94)',
      headerBorder: '#FBCFE8',
      titleColor: '#BE123C',
      accentColor: '#E11D48',
      heroBg: '#FFE4E6',
      heroBorder: '#FFFFFF',
      heroOverlayFrom: 'rgba(255, 255, 255, 0.95)',
      heroOverlayVia: 'rgba(255, 241, 242, 0.86)',
      heroOverlayTo: 'rgba(252, 231, 243, 0.55)',
      heroPatternBg: 'linear-gradient(135deg, #FFE4E6 0%, #FFFFFF 55%, #FCE7F3 100%)',
      ctaFrom: '#FB7185',
      ctaTo: '#E11D48',
      ctaShadow: '#9F1239',
      ctaText: '#FFFFFF',
      primaryFrom: '#F9A8D4',
      primaryTo: '#EC4899',
      primaryShadow: '#BE185D',
      primaryText: '#FFFFFF',
      cardBorder: '#FBCFE8',
      cardSurface: '#FFFFFF',
      progressGradient: 'linear-gradient(90deg, #E11D48 0%, #F472B6 60%, #FACC15 100%)',
      footerBorder: '#FBCFE8',
      swatches: ['#E11D48', '#F472B6', '#FACC15', '#FFFFFF'],
    },
  },
  {
    id: 'princess',
    name: 'Công Chúa Kẹo Ngọt',
    companionName: 'Công chúa Boo',
    companionLabel: 'Vương miện vàng kẹo bông gòn',
    description: 'Hồng phấn kẹo bông, tím mộng mơ và ánh vàng vương miện lấp lánh.',
    greetingHeadline: 'Chào mừng công chúa nhỏ Boo!',
    greetingSubline:
      'Lâu đài kẹo ngọt đầy mây hồng và vương miện vàng đã sẵn sàng. Mỗi câu trả lời đúng sẽ thắp sáng thêm một ngôi sao nhỏ!',
    greetingVoice: 'Xin chào công chúa nhỏ Boo! Chúc Boo học thật vui và giỏi giang!',
    selectedVoice: 'Chuyển sang chủ đề Công chúa kẹo ngọt lấp lánh rồi nè!',
    categories: ['cute'],
    motif: 'crown',
    palette: {
      pageBg: '#FDF2F8',
      blob1: 'rgba(249, 168, 212, 0.45)',
      blob2: 'rgba(216, 180, 254, 0.45)',
      blob3: 'rgba(254, 240, 138, 0.4)',
      headerBg: 'rgba(253, 242, 248, 0.92)',
      headerBorder: '#F5D0FE',
      titleColor: '#A21CAF',
      accentColor: '#DB2777',
      heroBg: '#FAE8FF',
      heroBorder: '#FFFFFF',
      heroOverlayFrom: 'rgba(255, 255, 255, 0.92)',
      heroOverlayVia: 'rgba(253, 242, 248, 0.85)',
      heroOverlayTo: 'rgba(245, 208, 254, 0.55)',
      heroPatternBg: 'linear-gradient(135deg, #FCE7F3 0%, #F3E8FF 55%, #FEF9C3 100%)',
      ctaFrom: '#E879F9',
      ctaTo: '#C026D3',
      ctaShadow: '#86198F',
      ctaText: '#FFFFFF',
      primaryFrom: '#FDE047',
      primaryTo: '#F59E0B',
      primaryShadow: '#B45309',
      primaryText: '#422006',
      cardBorder: '#F5D0FE',
      cardSurface: '#FFFFFF',
      progressGradient: 'linear-gradient(90deg, #EC4899 0%, #C026D3 55%, #FBBF24 100%)',
      footerBorder: '#F5D0FE',
      swatches: ['#EC4899', '#C026D3', '#FBBF24', '#FDF2F8'],
    },
  },
  {
    id: 'sakura',
    name: 'Hoa Anh Đào',
    companionName: 'Bé Anh Đào',
    companionLabel: 'Cánh hoa anh đào mùa xuân',
    description: 'Sắc hồng phấn dịu mát, trắng ngà thanh khiết và cánh hoa rơi lãng mạn.',
    greetingHeadline: 'Cùng đón mùa xuân hoa nở nhé Boo!',
    greetingSubline:
      'Không khí dịu nhẹ như những cánh hoa anh đào bay trong gió giúp Boo vừa học chữ, vừa đếm số thật thư giãn.',
    greetingVoice: 'Xin chào bé Boo! Chúng mình cùng học giữa vườn hoa anh đào nhé!',
    selectedVoice: 'Chuyển sang chủ đề Hoa anh đào dịu dàng rồi nè bé Boo!',
    categories: ['cute'],
    motif: 'sakura',
    palette: {
      pageBg: '#FFF7F9',
      blob1: 'rgba(253, 164, 175, 0.35)',
      blob2: 'rgba(251, 207, 232, 0.42)',
      blob3: 'rgba(255, 237, 213, 0.45)',
      headerBg: 'rgba(255, 247, 249, 0.92)',
      headerBorder: '#FECDD3',
      titleColor: '#9F1239',
      accentColor: '#E11D48',
      heroBg: '#FFE4E6',
      heroBorder: '#FFFFFF',
      heroOverlayFrom: 'rgba(255, 255, 255, 0.92)',
      heroOverlayVia: 'rgba(255, 241, 242, 0.85)',
      heroOverlayTo: 'rgba(254, 205, 211, 0.45)',
      heroPatternBg: 'linear-gradient(135deg, #FFE4E6 0%, #FFF7ED 60%, #FCE7F3 100%)',
      ctaFrom: '#FDA4AF',
      ctaTo: '#F43F5E',
      ctaShadow: '#BE123C',
      ctaText: '#FFFFFF',
      primaryFrom: '#FBCFE8',
      primaryTo: '#F472B6',
      primaryShadow: '#BE185D',
      primaryText: '#FFFFFF',
      cardBorder: '#FECDD3',
      cardSurface: '#FFFFFF',
      progressGradient: 'linear-gradient(90deg, #F43F5E 0%, #FB7185 50%, #F9A8D4 100%)',
      footerBorder: '#FECDD3',
      swatches: ['#FB7185', '#FBCFE8', '#FFF1F2', '#9F1239'],
    },
  },
  {
    id: 'unicorn',
    name: 'Kỳ Lân Mơ Mộng',
    companionName: 'Kỳ Lân Cầu Vồng',
    companionLabel: 'Bạn kỳ lân sừng vàng sao sáng',
    description: 'Tím lavender, xanh mây pastel, bạc hà và dải cầu vồng diệu kỳ.',
    greetingHeadline: 'Bay lên cầu vồng cùng Kỳ Lân nhé!',
    greetingSubline:
      'Một thế giới mộng mơ đầy mây tím, sao vàng và cầu vồng rực rỡ để trí tưởng tượng của bé Boo tỏa sáng mỗi ngày.',
    greetingVoice: 'Xin chào bé Boo! Bay lên cầu vồng học cùng kỳ lân nhé!',
    selectedVoice: 'Chuyển sang chủ đề Kỳ lân cầu vồng rồi nè bé Boo!',
    categories: ['cute'],
    motif: 'unicorn',
    palette: {
      pageBg: '#F8F5FF',
      blob1: 'rgba(196, 181, 253, 0.4)',
      blob2: 'rgba(165, 243, 252, 0.4)',
      blob3: 'rgba(251, 207, 232, 0.4)',
      headerBg: 'rgba(248, 245, 255, 0.92)',
      headerBorder: '#DDD6FE',
      titleColor: '#6D28D9',
      accentColor: '#DB2777',
      heroBg: '#EDE9FE',
      heroBorder: '#FFFFFF',
      heroOverlayFrom: 'rgba(255, 255, 255, 0.92)',
      heroOverlayVia: 'rgba(245, 243, 255, 0.85)',
      heroOverlayTo: 'rgba(207, 250, 254, 0.5)',
      heroPatternBg: 'linear-gradient(135deg, #EDE9FE 0%, #CFFAFE 50%, #FCE7F3 100%)',
      ctaFrom: '#A78BFA',
      ctaTo: '#7C3AED',
      ctaShadow: '#5B21B6',
      ctaText: '#FFFFFF',
      primaryFrom: '#67E8F9',
      primaryTo: '#06B6D4',
      primaryShadow: '#0E7490',
      primaryText: '#FFFFFF',
      cardBorder: '#DDD6FE',
      cardSurface: '#FFFFFF',
      progressGradient: 'linear-gradient(90deg, #8B5CF6 0%, #EC4899 50%, #22D3EE 100%)',
      footerBorder: '#DDD6FE',
      swatches: ['#8B5CF6', '#EC4899', '#22D3EE', '#FDE047'],
    },
  },
  {
    id: 'strawberry',
    name: 'Dâu Tây Ngọt Ngào',
    companionName: 'Bé Dâu Tây',
    companionLabel: 'Dâu tây má hồng lá xanh',
    description: 'Kem sữa tươi, đỏ dâu mọng ngọt và lá bạc hà tươi vui.',
    greetingHeadline: 'Hôm nay thật ngọt ngào nhé bé Boo!',
    greetingSubline:
      'Khu vườn dâu tây thơm lừng với những bông hoa cúc trắng sẽ khiến mỗi bài đếm số và màu sắc thêm thật hào hứng!',
    greetingVoice: 'Xin chào bé Boo! Vào vườn dâu tây ngọt ngào học thôi nào!',
    selectedVoice: 'Chuyển sang chủ đề Dâu tây ngọt ngào rồi nè bé Boo!',
    categories: ['cute'],
    motif: 'strawberry',
    palette: {
      pageBg: '#FFF8F6',
      blob1: 'rgba(253, 164, 175, 0.35)',
      blob2: 'rgba(167, 243, 208, 0.35)',
      blob3: 'rgba(254, 240, 138, 0.32)',
      headerBg: 'rgba(255, 248, 246, 0.92)',
      headerBorder: '#FECDD3',
      titleColor: '#BE123C',
      accentColor: '#059669',
      heroBg: '#FFE4E6',
      heroBorder: '#FFFFFF',
      heroOverlayFrom: 'rgba(255, 255, 255, 0.94)',
      heroOverlayVia: 'rgba(255, 245, 245, 0.85)',
      heroOverlayTo: 'rgba(209, 250, 229, 0.45)',
      heroPatternBg: 'linear-gradient(135deg, #FFE4E6 0%, #FFFBEB 55%, #D1FAE5 100%)',
      ctaFrom: '#FB7185',
      ctaTo: '#F43F5E',
      ctaShadow: '#BE123C',
      ctaText: '#FFFFFF',
      primaryFrom: '#34D399',
      primaryTo: '#10B981',
      primaryShadow: '#047857',
      primaryText: '#FFFFFF',
      cardBorder: '#FECDD3',
      cardSurface: '#FFFFFF',
      progressGradient: 'linear-gradient(90deg, #F43F5E 0%, #FB7185 55%, #10B981 100%)',
      footerBorder: '#FECDD3',
      swatches: ['#F43F5E', '#10B981', '#FDE047', '#FFF8F6'],
    },
  },
];

export const DEFAULT_THEME_ID: ThemeId = 'boo';

export function getThemeById(id: string | undefined): AppTheme {
  return APP_THEMES.find((t) => t.id === id) || APP_THEMES[0];
}
