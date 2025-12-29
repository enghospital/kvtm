import { state } from "./state.js";

const KEY = "sky_garden_save";

export function saveGame() {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function loadGame() {
  const data = localStorage.getItem(KEY);
  if (!data) return;
  Object.assign(state, JSON.parse(data));
}
