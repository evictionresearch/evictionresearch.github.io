/* ==========================================================================
   tipnotes.js — hover notes that explain a term
   ==========================================================================
   Companion to the `[term]{.tip data-tip="…"}` spans written in a page's
   .qmd, the same pattern the HPRM jurisdiction reports use. A term carries a
   dotted underline; its note opens in one shared bubble on hover, on
   keyboard focus, and on tap. The bubble is positioned here, in JS, so it
   can be kept inside the window. Styles are in policy-2026.css (.tip,
   .tip-bubble).
   ========================================================================== */
(function () {
  "use strict";

  var EDGE = 12; // px between the bubble and the window edge
  var GAP = 8;   // px between the bubble and the term
  var bubble = null;

  function ensureBubble() {
    if (bubble) return bubble;
    bubble = document.createElement("div");
    bubble.className = "tip-bubble";
    bubble.setAttribute("role", "tooltip");
    bubble.setAttribute("aria-hidden", "true");
    document.body.appendChild(bubble);
    return bubble;
  }

  function showBubble(tip) {
    var b = ensureBubble();
    b.textContent = tip.getAttribute("data-tip");
    // Shown invisibly first so it can be measured at its real size.
    b.style.visibility = "hidden";
    b.classList.add("is-open");
    var rect = tip.getBoundingClientRect();
    var left = Math.min(
      Math.max(rect.left, EDGE),
      window.innerWidth - b.offsetWidth - EDGE
    );
    var top = rect.top - b.offsetHeight - GAP;
    if (top < EDGE) top = rect.bottom + GAP;
    b.style.left = left + "px";
    b.style.top = top + "px";
    b.style.visibility = "visible";
  }

  function hideBubble() {
    if (bubble) bubble.classList.remove("is-open");
  }

  function build() {
    var tips = document.querySelectorAll(".tip[data-tip]");
    Array.prototype.forEach.call(tips, function (tip) {
      tip.setAttribute("tabindex", "0");
      tip.setAttribute("aria-label", tip.textContent + ": " + tip.getAttribute("data-tip"));
      tip.addEventListener("mouseenter", function () { showBubble(tip); });
      tip.addEventListener("mouseleave", hideBubble);
      tip.addEventListener("focus", function () { showBubble(tip); });
      tip.addEventListener("blur", hideBubble);
    });
    // A bubble left behind after the page moves is worse than none.
    window.addEventListener("scroll", hideBubble, true);
    window.addEventListener("resize", hideBubble);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
