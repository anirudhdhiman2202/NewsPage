// Simple "Read more" behaviour for news cards.
// If the body text overflows the clamped height, show a toggle button.

function initReadMoreCards() {
  const cards = document.querySelectorAll(".pb-card");
  cards.forEach((card) => {
    const body = card.querySelector(".pb-card-body");
    const button = card.querySelector(".pb-card-readmore");

    if (!body || !button) return;

    // Ensure we start from the clamped state.
    body.classList.remove("is-expanded");

    // Use a frame so layout (and line-clamp) has applied before we measure.
    requestAnimationFrame(() => {
      const isOverflowing = body.scrollHeight > body.offsetHeight + 1;

      if (isOverflowing) {
        card.classList.add("has-overflow");
        button.style.display = ""; // allow CSS to control display
      } else {
        card.classList.remove("has-overflow");
        button.style.display = "none";
      }
    });

    button.addEventListener("click", () => {
      const expanded = !body.classList.contains("is-expanded");
      body.classList.toggle("is-expanded", expanded);
      button.setAttribute("aria-expanded", expanded ? "true" : "false");
      button.textContent = expanded ? "Read less ▲" : "Read more ▾";
    });
  });
}

document.addEventListener("DOMContentLoaded", initReadMoreCards);

