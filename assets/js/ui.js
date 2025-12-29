import { state } from "./state.js";
import { SEEDS } from "./config.js";

export function renderApp() {
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="top-bar">
      💰 ${state.gold} |
      ⭐ Cấp ${state.level} |
      🌦 ${state.weather.name}
    </div>
    <div class="garden">
      ${state.plots.map((p, i) => renderPlot(p, i)).join("")}
    </div>
  `;
}

function renderPlot(plot, i) {
  if (plot.state === "empty") {
    return `<div class="plot" data-i="${i}"></div>`;
  }
  const seed = SEEDS[plot.seed];
  return `
    <div class="plot ${plot.state}" data-i="${i}">
      ${seed.icon}
    </div>
  `;
}
