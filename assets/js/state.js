import { GRID_SIZE, WEATHERS } from "./config.js";

export const state = {
  gold: 500,
  level: 1,
  exp: 0,
  zenMode: false,
  weather: WEATHERS[Math.floor(Math.random() * WEATHERS.length)],
  plots: Array.from({ length: GRID_SIZE }, () => ({
    state: "empty",
    seed: null,
    plantedAt: 0
  }))
};
