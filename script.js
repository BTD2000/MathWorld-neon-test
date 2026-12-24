/* =====================================================
   FILE: script.js
   PURPOSE: Provide shared theme, navigation, and page utilities.
   ===================================================== */

// ===== 1. Theme selection =====

(function restoreCustomTheme() {
  if (localStorage.getItem("theme") !== "custom") return;
  try {
    const colors = JSON.parse(localStorage.getItem("mathworld_custom_theme") || "null");
    if (!colors) return;
    const root = document.documentElement;
    for (const [key, value] of Object.entries({ bg: colors.bg, panel: colors.panel, ink: colors.ink, accent: colors.accent, "accent-strong": colors.accent, border: colors.border, "hover-bg": colors.border, muted: colors.ink, focus: colors.accent })) {
      if (value) root.style.setProperty("--" + key, value);
    }
    root.style.setProperty("--on-accent", "#ffffff");
  } catch (error) { console.error("Could not restore custom theme:", error); }
})();

function applyTheme(theme) {
  if (theme !== "custom") document.documentElement.removeAttribute("style");
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("theme", theme);
}


// ===== 2. Highlight the link for the current page =====
(function () {
  let page = (location.pathname.split("/").pop() || "index").replace(".html", "");
  if (page === "problem") {
    page = "problems";
  }

  document.querySelectorAll(".sidebar ul a").forEach(function (link) {
    link.classList.remove("active");

    const target = new URL(link.href, window.location.origin)
      .pathname.split("/")
      .pop()
      .replace(".html", "");

    if (target === page) {
      link.classList.add("active");
    }
  });
})();


// ===== 3. Typeset the math with KaTeX (only on pages that load it) =====
if (typeof renderMathInElement === "function") {
  renderMathInElement(document.body, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "\\[", right: "\\]", display: true },
      { left: "$", right: "$", display: false },
      { left: "\\(", right: "\\)", display: false}
    ]
  });
}


// ===== 4. Show a difficulty number nicely (scale 1 to 14) =====
function difficultyLabel(value) {
  if (value === null || value === undefined || value === "") {
    return "Unrated";
  }
  if (typeof value === "number") {
    return value + " / 14";
  }
  return String(value);
}


// ===== 5. Theme selection =====

const themeButtons = document.querySelectorAll("[data-theme-choice]");

themeButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const selectedTheme = button.dataset.themeChoice;

    applyTheme(selectedTheme);
  });
});
