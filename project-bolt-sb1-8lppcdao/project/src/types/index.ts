// Game state types
export interface GameState {
  currency: number;
  clickValue: number;
  autoClickRate: number;
  lastSaved: number;
  stats: GameStats;
  upgrades: Record<string, Upgrade>;
  achievements: Record<string, Achievement>;
}

export interface GameStats {
  totalClicks: number;
  totalCurrency: number;
  totalSpent: number;
  sessionStartTime: number;
  playTime: number;
}

export interface Upgrade {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  currentPrice: number;
  level: number;
  maxLevel: number;
  clickValueIncrease: number;
  autoClickIncrease: number;
  icon: string;
  unlocked: boolean;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  condition: (state: GameState) => boolean;
  reward: number;
  icon: string;
  achieved: boolean;
}