import { Achievement, GameState, Upgrade } from "../types";
import { DollarSign, MousePointer, Zap, Award, TrendingUp, Timer, Gift } from "lucide-react";

// Initial game state
export const initialGameState: GameState = {
  currency: 0,
  clickValue: 1,
  autoClickRate: 0,
  lastSaved: Date.now(),
  stats: {
    totalClicks: 0,
    totalCurrency: 0,
    totalSpent: 0,
    sessionStartTime: Date.now(),
    playTime: 0
  },
  upgrades: {
    clickPower: {
      id: "clickPower",
      name: "Click Power",
      description: "Increase the value of each click",
      basePrice: 10,
      currentPrice: 10,
      level: 0,
      maxLevel: 50,
      clickValueIncrease: 1,
      autoClickIncrease: 0,
      icon: "MousePointer",
      unlocked: true
    },
    autoClicker: {
      id: "autoClicker",
      name: "Auto Clicker",
      description: "Automatically generates clicks over time",
      basePrice: 50,
      currentPrice: 50,
      level: 0,
      maxLevel: 20,
      clickValueIncrease: 0,
      autoClickIncrease: 1,
      icon: "Zap",
      unlocked: true
    },
    clickBoost: {
      id: "clickBoost",
      name: "Click Boost",
      description: "Multiply your click value",
      basePrice: 200,
      currentPrice: 200,
      level: 0,
      maxLevel: 10,
      clickValueIncrease: 5,
      autoClickIncrease: 0,
      icon: "TrendingUp",
      unlocked: false
    },
    autoBoost: {
      id: "autoBoost",
      name: "Auto Boost",
      description: "Multiply your auto click rate",
      basePrice: 500,
      currentPrice: 500,
      level: 0,
      maxLevel: 10,
      clickValueIncrease: 0,
      autoClickIncrease: 5,
      icon: "Timer",
      unlocked: false
    }
  },
  achievements: {
    firstClick: {
      id: "firstClick",
      name: "First Click",
      description: "Make your first click",
      condition: (state) => state.stats.totalClicks >= 1,
      reward: 10,
      icon: "Award",
      achieved: false
    },
    tenClicks: {
      id: "tenClicks",
      name: "Getting Started",
      description: "Click 10 times",
      condition: (state) => state.stats.totalClicks >= 10,
      reward: 25,
      icon: "Award",
      achieved: false
    },
    hundredClicks: {
      id: "hundredClicks",
      name: "Dedicated Clicker",
      description: "Click 100 times",
      condition: (state) => state.stats.totalClicks >= 100,
      reward: 100,
      icon: "Award",
      achieved: false
    },
    firstUpgrade: {
      id: "firstUpgrade",
      name: "Upgraded",
      description: "Purchase your first upgrade",
      condition: (state) => Object.values(state.upgrades).some(upgrade => upgrade.level > 0),
      reward: 50,
      icon: "Gift",
      achieved: false
    }
  }
};

// Calculate the price of the next level for an upgrade
export const calculateUpgradePrice = (upgrade: Upgrade): number => {
  return Math.floor(upgrade.basePrice * Math.pow(1.15, upgrade.level));
};

// Format currency with appropriate suffix (K, M, B)
export const formatCurrency = (amount: number): string => {
  if (amount >= 1_000_000_000) {
    return `${(amount / 1_000_000_000).toFixed(1)}B`;
  } else if (amount >= 1_000_000) {
    return `${(amount / 1_000_000).toFixed(1)}M`;
  } else if (amount >= 1_000) {
    return `${(amount / 1_000).toFixed(1)}K`;
  } else {
    return amount.toFixed(0);
  }
};

// Get the appropriate icon component for an upgrade
export const getUpgradeIcon = (iconName: string) => {
  switch (iconName) {
    case "MousePointer":
      return MousePointer;
    case "Zap":
      return Zap;
    case "TrendingUp":
      return TrendingUp;
    case "Timer":
      return Timer;
    case "Award":
      return Award;
    case "Gift":
      return Gift;
    default:
      return DollarSign;
  }
};

// Check for unlockable upgrades
export const checkForUnlockableUpgrades = (state: GameState): GameState => {
  const newState = { ...state };
  
  // Unlock Click Boost after reaching level 5 of Click Power
  if (state.upgrades.clickPower.level >= 5 && !state.upgrades.clickBoost.unlocked) {
    newState.upgrades.clickBoost.unlocked = true;
  }
  
  // Unlock Auto Boost after reaching level 5 of Auto Clicker
  if (state.upgrades.autoClicker.level >= 5 && !state.upgrades.autoBoost.unlocked) {
    newState.upgrades.autoBoost.unlocked = true;
  }
  
  return newState;
};

// Check for achievements and return updated state
export const checkAchievements = (state: GameState): { state: GameState, newlyAchieved: Achievement[] } => {
  const newState = { ...state };
  const newlyAchieved: Achievement[] = [];
  
  Object.values(state.achievements).forEach(achievement => {
    if (!achievement.achieved && achievement.condition(state)) {
      newState.achievements[achievement.id].achieved = true;
      newState.currency += achievement.reward;
      newState.stats.totalCurrency += achievement.reward;
      newlyAchieved.push(achievement);
    }
  });
  
  return { state: newState, newlyAchieved };
};

// Calculate offline progress
export const calculateOfflineProgress = (state: GameState): { state: GameState, offlineEarnings: number } => {
  const now = Date.now();
  const timeDiff = (now - state.lastSaved) / 1000; // in seconds
  
  if (timeDiff < 5 || state.autoClickRate === 0) {
    return { state, offlineEarnings: 0 };
  }
  
  // Cap offline time to 8 hours (28800 seconds)
  const cappedTime = Math.min(timeDiff, 28800);
  const offlineEarnings = Math.floor(state.autoClickRate * state.clickValue * cappedTime);
  
  const newState = {
    ...state,
    currency: state.currency + offlineEarnings,
    lastSaved: now,
    stats: {
      ...state.stats,
      totalCurrency: state.stats.totalCurrency + offlineEarnings
    }
  };
  
  return { state: newState, offlineEarnings };
};