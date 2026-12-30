// Ladder: one step open at a time
document.addEventListener("click", (e) => {
  const step = e.target.closest(".st");
  if (!step) return;
  const open = step.getAttribute("aria-expanded") === "true";
  document.querySelectorAll(".st").forEach((x) => x.setAttribute("aria-expanded", "false"));
  step.setAttribute("aria-expanded", String(!open));
});
// After launch day the start date is replaced
if (Date.now() >= Date.UTC(2027, 0, 10, 23))
  document.querySelectorAll("[data-start]").forEach((x) => (x.textContent = x.dataset.start));
