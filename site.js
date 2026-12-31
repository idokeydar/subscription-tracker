document.getElementById("year").textContent = new Date().getFullYear();

// ---- Motion, on every page. style.css says how things move; this says when. ----

// Blocks appear one after another as they come into view. Anything already on screen
// when the page opens, and everything without this script, is simply visible.
const revealer = new IntersectionObserver((entries) => {
  entries.filter((entry) => entry.isIntersecting).forEach((entry, i) => {
    entry.target.style.setProperty("--order", i);
    entry.target.classList.add("shown");
    revealer.unobserve(entry.target);
  });
}, { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll("[data-reveal] > :not(section), [data-reveal] > section > *, .steps > li, .key-list > div").forEach((block) => {
  if (block.getBoundingClientRect().top < innerHeight) return;
  block.classList.add("reveal");
  revealer.observe(block);
});

// How far the page has scrolled, from 0 to 1 over one screen.
function linkScroll() {
  document.documentElement.style.setProperty("--scroll", Math.min(1, scrollY / innerHeight).toFixed(3));
}
addEventListener("scroll", linkScroll, { passive: true });
linkScroll();

// The button glows where the pointer is.
document.querySelectorAll(".drop").forEach((button) => button.addEventListener("pointermove", (event) => {
  const box = button.getBoundingClientRect();
  button.style.setProperty("--x", `${event.clientX - box.left}px`);
  button.style.setProperty("--y", `${event.clientY - box.top}px`);
}));
