// dialogue.js — the dialogue line and the findings log (DOM overlay).
// One job: what the characters say and what the player has found.
import { INTRO_LINE } from "./config.js";

export function createDialogue() {
  const box = document.getElementById("dialogue");
  const logList = document.getElementById("log-list");
  let lines = [];

  function say(text) {
    box.textContent = text;
    box.classList.remove("pop");
    void box.offsetWidth;
    box.classList.add("pop");
  }

  function log(text) {
    lines.push(text);
    if (lines.length > 4) lines = lines.slice(-4);
    logList.innerHTML = "";
    for (const line of lines) {
      const li = document.createElement("li");
      li.textContent = "\u2713 " + line;
      logList.appendChild(li);
    }
  }

  function reset() {
    lines = [];
    logList.innerHTML = "";
    say(INTRO_LINE);
  }

  return { say, log, reset };
}
