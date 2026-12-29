(() => {
  "use strict";

  /**
   * Renders the crisp original portrait photo inside .portrait-frame
   * by displaying the native high-DPI <img> element cleanly.
   */
  function render(canvasId, fallbackId, src) {
    const canvas = typeof canvasId === "string" ? document.getElementById(canvasId) : canvasId;
    const fallback = typeof fallbackId === "string" ? document.getElementById(fallbackId) : fallbackId;

    if (canvas) {
      canvas.hidden = true;
    }
    if (fallback) {
      if (src && fallback.getAttribute("src") !== src) {
        fallback.setAttribute("src", src);
      }
      fallback.hidden = false;
    }
  }

  window.PortraitRenderer = { render };
})();
