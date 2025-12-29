import { state } from "./state.js";
import { SEEDS } from "./config.js";
import { saveGame } from "./storage.js";
import { renderApp } from "./ui.js";

export function handleClick(index, selectedSeed) {
  const plot = state.plots[index];

  if (plot.state === "empty" && selectedSeed) {
    const s = SEEDS[selectedSeed];
    if (!state.zenMode && state.gold < s.price) return;

    if (!state.zenMode) state.gold -= s.price;

    plot.state = "growing";
    plot.seed = selectedSeed;
    plot.plantedAt = Date.now();
  }

  else if (plot.state === "ready") {
    const s = SEEDS[plot.seed];
    state.gold += s.earn;
    state.exp += 20;

    plot.state = "empty";
    plot.seed = null;
    plot.plantedAt = 0;
  }

  saveGame();
  renderApp();
}

export function tick() {
  state.plots.forEach(plot => {
    if (plot.state === "growing") {
      const s = SEEDS[plot.seed];
      if (Date.now() - plot.plantedAt >= s.time * state.weather.speed) {
        plot.state = "ready";
      }
    }
  });
}
