import { LearningProgress, STICKERS, TopicId, TOPIC_TARGETS } from './types';
import { APP_THEMES, DEFAULT_THEME_ID, ThemeId } from './themes';

const STORAGE_KEY = 'vuong_quoc_be_yeu_progress_v1';

const EMPTY_COMPLETIONS: Record<TopicId, number> = {
  numbers: 0,
  math: 0,
  colors: 0,
  alphabet: 0,
  spatial: 0,
  thinking: 0,
  animals: 0,
  shapes: 0,
  habits: 0,
};

const EMPTY_ITEMS: Record<TopicId, string[]> = {
  numbers: [],
  math: [],
  colors: [],
  alphabet: [],
  spatial: [],
  thinking: [],
  animals: [],
  shapes: [],
  habits: [],
};

export const DEFAULT_PROGRESS: LearningProgress = {
  stars: 0,
  lessonsCompleted: 0,
  totalMinutes: 0,
  totalSeconds: 0,
  unlockedStickers: ['bobo-star'],
  topicCompletions: { ...EMPTY_COMPLETIONS },
  completedItems: {
    numbers: [],
    math: [],
    colors: [],
    alphabet: [],
    spatial: [],
    thinking: [],
    animals: [],
    shapes: [],
    habits: [],
  },
  skillsPracticed: [],
  history: [],
  soundEnabled: true,
  musicEnabled: false,
  selectedTheme: DEFAULT_THEME_ID,
};

export function loadProgress(): LearningProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<LearningProgress>;
    const rawItems = (parsed.completedItems || {}) as Partial<Record<TopicId, string[]>>;
    const mergedItems: Record<TopicId, string[]> = {
      numbers: Array.isArray(rawItems.numbers) ? rawItems.numbers : [],
      math: Array.isArray(rawItems.math) ? rawItems.math : [],
      colors: Array.isArray(rawItems.colors) ? rawItems.colors : [],
      alphabet: Array.isArray(rawItems.alphabet) ? rawItems.alphabet : [],
      spatial: Array.isArray(rawItems.spatial) ? rawItems.spatial : [],
      thinking: Array.isArray(rawItems.thinking) ? rawItems.thinking : [],
      animals: Array.isArray(rawItems.animals) ? rawItems.animals : [],
      shapes: Array.isArray(rawItems.shapes) ? rawItems.shapes : [],
      habits: Array.isArray(rawItems.habits) ? rawItems.habits : [],
    };
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      topicCompletions: {
        ...EMPTY_COMPLETIONS,
        ...(parsed.topicCompletions || {}),
      },
      completedItems: mergedItems,
      unlockedStickers: Array.isArray(parsed.unlockedStickers)
        ? Array.from(new Set(['bobo-star', ...parsed.unlockedStickers]))
        : ['bobo-star'],
      skillsPracticed: Array.isArray(parsed.skillsPracticed) ? parsed.skillsPracticed : [],
      history: Array.isArray(parsed.history) ? parsed.history.slice(0, 40) : [],
      musicEnabled: false,
      selectedTheme: APP_THEMES.some((t) => t.id === parsed.selectedTheme)
        ? (parsed.selectedTheme as ThemeId)
        : DEFAULT_THEME_ID,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: LearningProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota errors
  }
}

export function computeUnlockedStickers(stars: number, current: string[]): {
  unlocked: string[];
  newlyUnlocked: string[];
} {
  const set = new Set<string>(['bobo-star', ...current]);
  const newlyUnlocked: string[] = [];
  for (const s of STICKERS) {
    if (stars >= s.requiredStars && !set.has(s.id)) {
      set.add(s.id);
      newlyUnlocked.push(s.id);
    }
  }
  return { unlocked: Array.from(set), newlyUnlocked };
}

export function getTopicProgress(progress: LearningProgress, topic: TopicId): {
  done: number;
  total: number;
  percent: number;
} {
  const total = TOPIC_TARGETS[topic];
  const uniqueCount = (progress.completedItems[topic] || []).length;
  const fallbackCount = progress.topicCompletions[topic] || 0;
  // For open-ended quiz topics like math, use completions count up to target
  const done = Math.min(total, topic === 'math' ? Math.max(uniqueCount, fallbackCount) : uniqueCount);
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;
  return { done, total, percent };
}

export function recordActivityResult(
  prev: LearningProgress,
  topic: TopicId,
  activity: string,
  skillName: string,
  starsEarned = 1,
  itemKey?: string,
): { next: LearningProgress; newlyUnlocked: string[] } {
  const newStars = prev.stars + starsEarned;
  const { unlocked, newlyUnlocked } = computeUnlockedStickers(newStars, prev.unlockedStickers);
  const skillsSet = new Set(prev.skillsPracticed);
  skillsSet.add(skillName);

  const prevItems = prev.completedItems[topic] || [];
  const nextItems = itemKey ? Array.from(new Set([...prevItems, itemKey])) : prevItems;

  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    topic,
    activity,
    starsEarned,
    completedAt: Date.now(),
  };

  const next: LearningProgress = {
    ...prev,
    stars: newStars,
    lessonsCompleted: prev.lessonsCompleted + 1,
    unlockedStickers: unlocked,
    topicCompletions: {
      ...prev.topicCompletions,
      [topic]: (prev.topicCompletions[topic] || 0) + 1,
    },
    completedItems: {
      ...EMPTY_ITEMS,
      ...prev.completedItems,
      [topic]: nextItems,
    },
    skillsPracticed: Array.from(skillsSet),
    history: [entry, ...prev.history].slice(0, 40),
  };
  return { next, newlyUnlocked };
}
