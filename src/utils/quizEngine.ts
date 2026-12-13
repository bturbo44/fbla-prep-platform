import type {
  Difficulty,
  EventId,
  Question,
  ShuffledQuestion,
  UserProgress,
} from '../types';

export function shuffleArray<T>(items: T[], rng: () => number = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function createSeededRng(seedStr: string): () => number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function prepareShuffledQuestion(
  q: Question,
  randomizeAnswers: boolean,
  rng: () => number = Math.random
): ShuffledQuestion {
  if (!randomizeAnswers) {
    return {
      question: q,
      shuffledChoices: [...q.choices],
      shuffledCorrectIndex: q.correctIndex,
    };
  }
  const indices = shuffleArray([0, 1, 2, 3], rng);
  const shuffledChoices = indices.map((origIdx) => q.choices[origIdx]);
  const shuffledCorrectIndex = indices.indexOf(q.correctIndex);
  return {
    question: q,
    shuffledChoices,
    shuffledCorrectIndex,
  };
}

export function selectUniqueQuestions(
  pool: Question[],
  count: number,
  randomizeAnswers: boolean,
  rng: () => number = Math.random
): ShuffledQuestion[] {
  const seen = new Set<string>();
  const deduped = pool.filter((q) => {
    if (seen.has(q.id)) return false;
    seen.add(q.id);
    return true;
  });
  const picked = shuffleArray(deduped, rng).slice(0, Math.min(count, deduped.length));
  return picked.map((q) => prepareShuffledQuestion(q, randomizeAnswers, rng));
}

export function buildCombinedQuestions(
  allQuestions: Question[],
  options: {
    totalCount: number;
    distribution: 'equal' | 'random' | 'custom';
    percentages: Record<EventId, number>;
    selectedTopicsByEvent?: Partial<Record<EventId, string[]>>;
    difficulties?: Difficulty[];
    randomizeAnswers: boolean;
  }
): ShuffledQuestion[] {
  const { totalCount, distribution, percentages, selectedTopicsByEvent, difficulties, randomizeAnswers } = options;

  const filterPool = (eventId: EventId) =>
    allQuestions.filter((q) => {
      if (q.event !== eventId) return false;
      if (difficulties && difficulties.length > 0 && !difficulties.includes(q.difficulty)) return false;
      const allowedTopics = selectedTopicsByEvent?.[eventId];
      if (allowedTopics && allowedTopics.length > 0 && !allowedTopics.includes(q.topic)) return false;
      return true;
    });

  const events: EventId[] = [
    'information-technology',
    'investments-securities',
    'business-concepts',
    'cybersecurity',
  ];

  if (distribution === 'random') {
    const combinedPool = events.flatMap((e) => filterPool(e));
    return selectUniqueQuestions(combinedPool, totalCount, randomizeAnswers);
  }

  const pools: Record<EventId, Question[]> = {
    'information-technology': shuffleArray(filterPool('information-technology')),
    'investments-securities': shuffleArray(filterPool('investments-securities')),
    'business-concepts': shuffleArray(filterPool('business-concepts')),
    cybersecurity: shuffleArray(filterPool('cybersecurity')),
  };

  let targets: Record<EventId, number>;
  if (distribution === 'equal') {
    const activeEvents = events.filter((e) => pools[e].length > 0);
    targets = {
      'information-technology': 0,
      'investments-securities': 0,
      'business-concepts': 0,
      cybersecurity: 0,
    };
    if (activeEvents.length > 0) {
      const base = Math.floor(totalCount / activeEvents.length);
      let rem = totalCount - base * activeEvents.length;
      for (const e of activeEvents) {
        targets[e] = base + (rem > 0 ? 1 : 0);
        if (rem > 0) rem--;
      }
    }
  } else {
    const sumPct = events.reduce((acc, e) => acc + Math.max(0, percentages[e] || 0), 0) || 100;
    targets = {
      'information-technology': Math.round((Math.max(0, percentages['information-technology'] || 0) / sumPct) * totalCount),
      'investments-securities': Math.round((Math.max(0, percentages['investments-securities'] || 0) / sumPct) * totalCount),
      'business-concepts': Math.round((Math.max(0, percentages['business-concepts'] || 0) / sumPct) * totalCount),
      cybersecurity: Math.round((Math.max(0, percentages.cybersecurity || 0) / sumPct) * totalCount),
    };
    // Adjust rounding difference
    let diff =
      totalCount -
      (targets['information-technology'] +
        targets['investments-securities'] +
        targets['business-concepts'] +
        targets.cybersecurity);
    for (const e of events) {
      if (diff === 0) break;
      if (diff > 0 && pools[e].length > targets[e]) {
        targets[e] += 1;
        diff--;
      } else if (diff < 0 && targets[e] > 0) {
        targets[e] -= 1;
        diff++;
      }
    }
  }

  const selected: Question[] = [];
  const usedIds = new Set<string>();

  for (const e of events) {
    const take = pools[e].slice(0, targets[e]);
    for (const q of take) {
      selected.push(q);
      usedIds.add(q.id);
    }
  }

  // Top up if any event had fewer questions than its target
  if (selected.length < totalCount) {
    const leftovers = shuffleArray(
      events.flatMap((e) => pools[e]).filter((q) => !usedIds.has(q.id))
    );
    for (const q of leftovers) {
      if (selected.length >= totalCount) break;
      selected.push(q);
      usedIds.add(q.id);
    }
  }

  return shuffleArray(selected).map((q) => prepareShuffledQuestion(q, randomizeAnswers));
}

export function buildDailyChallengeQuestions(
  allQuestions: Question[],
  dateStr: string,
  randomizeAnswers: boolean
): ShuffledQuestion[] {
  const rng = createSeededRng(`fbla-daily-${dateStr}`);
  const hardPool = allQuestions.filter(
    (q) => q.difficulty === 'Hard' || q.difficulty === 'Very Hard'
  );
  const events: EventId[] = [
    'information-technology',
    'investments-securities',
    'business-concepts',
    'cybersecurity',
  ];
  const counts = [5, 5, 5, 5]; // 20 total across all four events
  const selected: Question[] = [];

  events.forEach((eventId, idx) => {
    const eventPool = shuffleArray(
      hardPool.filter((q) => q.event === eventId),
      rng
    );
    selected.push(...eventPool.slice(0, counts[idx]));
  });

  return shuffleArray(selected, rng).map((q) =>
    prepareShuffledQuestion(q, randomizeAnswers, rng)
  );
}

export function buildAdaptiveQuestions(
  allQuestions: Question[],
  progress: UserProgress,
  count: number,
  eventFilter: EventId | 'all',
  randomizeAnswers: boolean
): ShuffledQuestion[] {
  const pool =
    eventFilter === 'all'
      ? allQuestions
      : allQuestions.filter((q) => q.event === eventFilter);

  // Compute topic accuracy map
  const topicTotals: Record<string, { attempts: number; correct: number }> = {};
  for (const q of pool) {
    const st = progress.questionStats[q.id];
    if (!st) continue;
    const key = `${q.event}::${q.topic}`;
    if (!topicTotals[key]) topicTotals[key] = { attempts: 0, correct: 0 };
    topicTotals[key].attempts += st.attempts;
    topicTotals[key].correct += st.correct;
  }

  const missedSet = new Set(progress.missedIds);

  // Priority score: higher = more urgent to practice
  const scored = pool.map((q) => {
    const st = progress.questionStats[q.id];
    const topicKey = `${q.event}::${q.topic}`;
    const tStat = topicTotals[topicKey];
    let score = 0;

    // 1. Topics with lowest accuracy
    if (tStat && tStat.attempts > 0) {
      const topicAcc = tStat.correct / tStat.attempts;
      if (topicAcc < 0.75) {
        score += (1 - topicAcc) * 50;
      }
    }

    // 2. Previously missed questions
    if (missedSet.has(q.id)) {
      score += 40;
    }

    // 3. Difficult questions not yet mastered
    const isHard = q.difficulty === 'Hard' || q.difficulty === 'Very Hard';
    const isMastered = st && st.attempts > 0 && st.correct / st.attempts >= 0.8 && st.lastCorrect;
    if (isHard && !isMastered) {
      score += q.difficulty === 'Very Hard' ? 28 : 20;
    }

    // 4. Never attempted
    if (!st) {
      score += 15;
    } else if (!st.lastCorrect) {
      score += 22;
    }

    // Small random jitter so repeated adaptive sessions vary
    score += Math.random() * 8;
    return { q, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const picked = scored.slice(0, Math.min(count, scored.length)).map((s) => s.q);
  return shuffleArray(picked).map((q) => prepareShuffledQuestion(q, randomizeAnswers));
}
