import { GameState, initialGameState } from "./gameUtils";

const GAME_STATE_KEY = "clickToEarnGameState";

// Save game state to local storage
export const saveGameState = (state: GameState): void => {
  try {
    const stateToSave = {
      ...state,
      lastSaved: Date.now()
    };
    localStorage.setItem(GAME_STATE_KEY, JSON.stringify(stateToSave));
  } catch (error) {
    console.error("Failed to save game state:", error);
  }
};

// Load game state from local storage
export const loadGameState = (): GameState => {
  try {
    const savedState = localStorage.getItem(GAME_STATE_KEY);
    if (savedState) {
      return JSON.parse(savedState) as GameState;
    }
  } catch (error) {
    console.error("Failed to load game state:", error);
  }
  return initialGameState;
};

// Reset game state
export const resetGameState = (): void => {
  try {
    localStorage.removeItem(GAME_STATE_KEY);
  } catch (error) {
    console.error("Failed to reset game state:", error);
  }
};

// Auto-save functionality
export const setupAutoSave = (
  getState: () => GameState,
  interval: number = 30000
): () => void => {
  const intervalId = setInterval(() => {
    const currentState = getState();
    saveGameState(currentState);
  }, interval);

  return () => clearInterval(intervalId);
};