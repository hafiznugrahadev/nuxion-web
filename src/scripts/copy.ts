/**
 * Delegated copy-to-clipboard handler.
 *
 * Any element with `.copy-btn` copies either its `data-copy` literal or the
 * rendered text of the element matching `data-copy-target`. Visual feedback
 * is pure CSS: the `.is-copied` class swaps `.copy-default` for
 * `.copy-copied` (see global.css).
 */

function textFor(btn: HTMLElement): string {
  const selector = btn.dataset.copyTarget;
  if (selector) {
    // innerText preserves the rendered line breaks of terminal blocks.
    const el = document.querySelector<HTMLElement>(selector);
    return el?.innerText.trim() ?? "";
  }
  return btn.dataset.copy ?? "";
}

document.addEventListener("click", (event) => {
  const btn = (event.target as HTMLElement | null)?.closest<HTMLElement>(".copy-btn");
  if (!btn) return;

  const text = textFor(btn);
  if (!text) return;

  navigator.clipboard.writeText(text).catch(() => {
    // Clipboard can be rejected (permissions); never surface as an error.
  });

  btn.classList.add("is-copied");
  const previous = Number(btn.dataset.copyTimer ?? 0);
  window.clearTimeout(previous);
  btn.dataset.copyTimer = String(
    window.setTimeout(() => btn.classList.remove("is-copied"), 1600),
  );
});
