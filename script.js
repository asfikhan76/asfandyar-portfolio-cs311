// Stable typing + deleting loop (no flicker)
document.addEventListener('DOMContentLoaded', () => {
  const name = 'Muhammad Asfandyar';
  const el = document.getElementById('typed-name');
  if (!el) return;

  const TYPING_SPEED = 120; // ms per char when typing
  const DELETING_SPEED = 60; // ms per char when deleting
  const PAUSE_AFTER_TYPED = 1400; // pause after full name shown
  const PAUSE_BEFORE_TYPING = 500; // pause before retyping

  let pos = 0;
  let isDeleting = false;

  function tick() {
    // Update the visible text strictly based on pos
    el.textContent = name.slice(0, pos);

    if (!isDeleting) {
      // Typing forward
      if (pos < name.length) {
        pos++;
        setTimeout(tick, TYPING_SPEED);
      } else {
        // Reached the end, pause then start deleting
        setTimeout(() => { isDeleting = true; tick(); }, PAUSE_AFTER_TYPED);
      }
    } else {
      // Deleting
      if (pos > 0) {
        pos--;
        setTimeout(tick, DELETING_SPEED);
      } else {
        // Fully deleted, pause then start typing again
        setTimeout(() => { isDeleting = false; tick(); }, PAUSE_BEFORE_TYPING);
      }
    }
  }

  // Start after a short delay so the page settles visually
  setTimeout(tick, 250);
});
