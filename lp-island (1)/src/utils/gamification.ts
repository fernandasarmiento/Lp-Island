/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Badge {
  id: string;
  title: string;
  desc: string;
  emoji: string;
  color: string;
  reqXp: number;
}

export const BADGES: Badge[] = [
  {
    id: "explorer",
    title: "Primer Paso",
    desc: "Inicia tu entrenamiento prehistórico de liderazgo en la isla.",
    emoji: "🐣",
    color: "from-amber-100 to-amber-200 text-amber-700",
    reqXp: 0,
  },
  {
    id: "scholar",
    title: "Académica de Campo",
    desc: "Suma 50 XP resolviendo lecciones de principios.",
    emoji: "🎓",
    color: "from-sky-100 to-sky-200 text-sky-700",
    reqXp: 50,
  },
  {
    id: "conservationist",
    title: "Ecolíder Activa",
    desc: "Suma 100 XP completando misiones ecológicas de decisión.",
    emoji: "🌲",
    color: "from-emerald-100 to-emerald-200 text-emerald-700",
    reqXp: 100,
  },
  {
    id: "barraiser",
    title: "Bar Raiser Honoraria",
    desc: "Suma 200 XP superando las rigurosas entrevistas de Dinoa.",
    emoji: "🌋",
    color: "from-rose-100 to-rose-200 text-rose-700",
    reqXp: 200,
  },
];

export const calculateLevel = (xp: number): number => {
  return Math.max(1, Math.floor(xp / 100) + 1);
};

export const getNextLevelProgress = (xp: number): { currentLevelXp: number; nextLevelXp: number; percentage: number } => {
  const currentLevel = calculateLevel(xp);
  const baseLevelXp = (currentLevel - 1) * 100;
  const targetLevelXp = currentLevel * 100;
  const currentLevelProgress = xp - baseLevelXp;
  const nextLevelNeeded = 100;
  const percentage = Math.min(100, Math.ceil((currentLevelProgress / nextLevelNeeded) * 100));

  return {
    currentLevelXp: currentLevelProgress,
    nextLevelXp: nextLevelNeeded,
    percentage,
  };
};
