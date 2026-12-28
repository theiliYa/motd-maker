const DEFAULTS = {
  line1: "&a&lWelcome to &bMy Server",
  line2: "&7Have fun! &fJoin us at &eplay.example.com",
};

const COLORS = {
  0: "#000000",
  1: "#0000aa",
  2: "#00aa00",
  3: "#00aaaa",
  4: "#aa0000",
  5: "#aa00aa",
  6: "#ffaa00",
  7: "#aaaaaa",
  8: "#555555",
  9: "#5555ff",
  a: "#55ff55",
  b: "#55ffff",
  c: "#ff5555",
  d: "#ff55ff",
  e: "#ffff55",
  f: "#ffffff",
};

const STYLE_KEYS = {
  l: "bold",
  o: "italic",
  n: "underline",
  m: "strike",
  k: "obfuscated",
};

const ICON_SVG = `
<svg viewBox="0 0 8 8" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
  <rect width="8" height="8" fill="#8b5a2b"/>
  <rect x="0" y="0" width="8" height="1" fill="#6aaa3f"/>
  <rect x="0" y="1" width="8" height="1" fill="#5b8f36"/>
  <rect x="0" y="2" width="2" height="1" fill="#5b8f36"/>
  <rect x="3" y="2" width="1" height="1" fill="#5b8f36"/>
  <rect x="6" y="2" width="2" height="1" fill="#5b8f36"/>
  <rect x="2" y="3" width="1" height="1" fill="#7a4a20"/>
  <rect x="5" y="3" width="1" height="1" fill="#a06a3a"/>
  <rect x="0" y="4" width="1" height="1" fill="#a06a3a"/>
  <rect x="3" y="4" width="2" height="1" fill="#7a4a20"/>
  <rect x="7" y="4" width="1" height="1" fill="#6b3f19"/>
  <rect x="1" y="5" width="2" height="1" fill="#6b3f19"/>
  <rect x="5" y="5" width="1" height="1" fill="#a06a3a"/>
  <rect x="2" y="6" width="1" height="1" fill="#a06a3a"/>
  <rect x="4" y="6" width="2" height="1" fill="#7a4a20"/>
  <rect x="7" y="6" width="1" height="1" fill="#a06a3a"/>
  <rect x="0" y="7" width="2" height="1" fill="#6b3f19"/>
  <rect x="3" y="7" width="1" height="1" fill="#a06a3a"/>
  <rect x="6" y="7" width="1" height="1" fill="#6b3f19"/>
</svg>`;

const line1 = document.getElementById("line1");
const line2 = document.getElementById("line2");
const count1 = document.getElementById("count1");
const count2 = document.getElementById("count2");
const previewLine1 = document.getElementById("previewLine1");
const previewLine2 = document.getElementById("previewLine2");
const outputText = document.getElementById("outputText");
const copyBtn = document.getElementById("copyBtn");
const swapBtn = document.getElementById("swapBtn");
const resetBtn = document.getElementById("resetBtn");
const toast = document.getElementById("toast");
const toolbar = document.querySelector(".toolbar");

document.getElementById("serverIcon").innerHTML = ICON_SVG;

let activeInput = line1;
let toastTimer = null;

function renderMinecraftText(container, input, baseColor) {
  container.textContent = "";

  const state = {
    color: baseColor,
    bold: false,
    italic: false,
    underline: false,
    strike: false,
    obfuscated: false,
  };

  let buffer = "";

  function resetState() {
    state.color = baseColor;
    state.bold = false;
    state.italic = false;
    state.underline = false;
    state.strike = false;
    state.obfuscated = false;
  }

  function flush() {
    if (!buffer) return;

    const span = document.createElement("span");
    span.textContent = buffer;
    span.style.color = state.color;
    if (state.bold) span.style.fontWeight = "700";
    if (state.italic) span.style.fontStyle = "italic";

    const decorations = [];
    if (state.underline) decorations.push("underline");
    if (state.strike) decorations.push("line-through");
    if (decorations.length) span.style.textDecoration = decorations.join(" ");
    if (state.obfuscated) span.className = "mc-obfuscated";

    container.appendChild(span);
    buffer = "";
  }

  for (let i = 0; i < input.length; i++) {
    const char = input[i];

    if ((char === "&" || char === "§") && i + 1 < input.length) {
      const code = input[i + 1].toLowerCase();

      if (code === "r") {
        flush();
        resetState();
        i++;
        continue;
      }

      if (code in COLORS) {
        flush();
        resetState();
        state.color = COLORS[code];
        i++;
        continue;
      }

      if (code in STYLE_KEYS) {
        flush();
        state[STYLE_KEYS[code]] = true;
        i++;
        continue;
      }
    }

    buffer += char;
  }

  flush();
}

function toSectionCodes(text) {
  return text.replace(/&/g, "§");
}

function buildProperty(firstLine, secondLine) {
  const escapedNewline = "\\n";
  return "motd=" + toSectionCodes(firstLine) + escapedNewline + toSectionCodes(secondLine);
}

function update() {
  renderMinecraftText(previewLine1, line1.value, "#ffffff");
  renderMinecraftText(previewLine2, line2.value, "#aaaaaa");
  outputText.value = buildProperty(line1.value, line2.value);
  count1.textContent = line1.value.length + " chars";
  count2.textContent = line2.value.length + " chars";
}

function insertCode(code) {
  const input = activeInput;
  const start = input.selectionStart ?? input.value.length;
  const end = input.selectionEnd ?? start;
  const token = "&" + code;

  input.value = input.value.slice(0, start) + token + input.value.slice(end);
  const cursor = start + token.length;

  input.focus();
  input.setSelectionRange(cursor, cursor);
  update();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1600);
}

async function copyProperty() {
  const text = outputText.value;

  try {
    await navigator.clipboard.writeText(text);
  } catch {
    outputText.select();
    document.execCommand("copy");
    outputText.setSelectionRange(0, 0);
  }

  showToast("Copied the motd line");
}

toolbar.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-code]");
  if (!button) return;
  insertCode(button.dataset.code);
});

[line1, line2].forEach((input) => {
  input.addEventListener("focus", () => {
    activeInput = input;
  });
  input.addEventListener("input", update);
});

function swapLines() {
  const first = line1.value;
  line1.value = line2.value;
  line2.value = first;
  update();
}

function resetLines() {
  line1.value = DEFAULTS.line1;
  line2.value = DEFAULTS.line2;
  update();
}

copyBtn.addEventListener("click", copyProperty);
swapBtn.addEventListener("click", swapLines);
resetBtn.addEventListener("click", resetLines);

line1.value = DEFAULTS.line1;
line2.value = DEFAULTS.line2;
update();
