// inventory.js — the inventory strip with its two objects (DOM overlay).
// One job: show the two carried objects and describe one when clicked.
import { INVENTORY } from "./config.js";

function iconSvg(kind) {
  if (kind === "key") {
    return `<svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
      <circle cx="14" cy="24" r="9" fill="none" stroke="#e8c25a" stroke-width="4"/>
      <line x1="22" y1="24" x2="42" y2="24" stroke="#e8c25a" stroke-width="4" stroke-linecap="round"/>
      <line x1="34" y1="24" x2="34" y2="32" stroke="#e8c25a" stroke-width="4" stroke-linecap="round"/>
      <line x1="41" y1="24" x2="41" y2="31" stroke="#e8c25a" stroke-width="4" stroke-linecap="round"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
    <rect x="10" y="7" width="28" height="34" rx="3" fill="#f4e3c2" stroke="#8a6f3f" stroke-width="2"/>
    <line x1="15" y1="16" x2="33" y2="16" stroke="#8a6f3f" stroke-width="2"/>
    <line x1="15" y1="23" x2="33" y2="23" stroke="#8a6f3f" stroke-width="2"/>
    <line x1="15" y1="30" x2="27" y2="30" stroke="#8a6f3f" stroke-width="2"/>
  </svg>`;
}

export function createInventory(onDescribe) {
  const strip = document.getElementById("inventory");
  for (const item of INVENTORY) {
    const slot = document.createElement("button");
    slot.className = "slot";
    slot.type = "button";
    slot.innerHTML = `${iconSvg(item.icon)}<span>${item.name}</span>`;
    slot.addEventListener("click", () => onDescribe(item));
    strip.appendChild(slot);
  }
}
