export interface LevelInfo {
  level: number;
  xpToNextLevel: number;
}

const LEVEL_THRESHOLDS = {
  1: 100,   // Level 1: 0-100 XP
  2: 300,   // Level 2: 101-300 XP
  3: 600,   // Level 3: 301-600 XP
  4: Infinity // Level 4: 601+ XP (max level)
};

export function calculateLevel(totalXp: number): LevelInfo {
  if (totalXp <= LEVEL_THRESHOLDS[1]) {
    return {
      level: 1,
      xpToNextLevel: LEVEL_THRESHOLDS[1] + 1 - totalXp
    };
  }
  
  if (totalXp <= LEVEL_THRESHOLDS[2]) {
    return {
      level: 2,
      xpToNextLevel: LEVEL_THRESHOLDS[2] + 1 - totalXp
    };
  }
  
  if (totalXp <= LEVEL_THRESHOLDS[3]) {
    return {
      level: 3,
      xpToNextLevel: LEVEL_THRESHOLDS[3] + 1 - totalXp
    };
  }
  
  // Max level reached
  return {
    level: 4,
    xpToNextLevel: 0
  };
}
