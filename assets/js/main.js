import { renderApp } from "./ui.js";
import { loadGame } from "./storage.js";
import { handleClick, tick } from "./game.js";

loadGame();
renderApp();

document.body.addEventListener("click", e => {
  if (e.target.classList.contains("plot")) {
    handleClick(Number(e.target.dataset.i), "carrot");
  }
});

setInterval(() => {
  tick();
  renderApp();
}, 1000);
