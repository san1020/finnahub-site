const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (document.querySelector("[data-entrance]") && "IntersectionObserver" in window && !motion.matches) {
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      reveal.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  document.querySelectorAll("[data-entrance]").forEach((item, index) => {
    item.style.transitionDelay = String((index % 4) * 70) + "ms";
    reveal.observe(item);
  });
  document.documentElement.classList.add("motion-ready");
}

const preview = document.querySelector("#preview");
const links = [...document.querySelectorAll("[data-screen]")];
const shots = [...document.querySelectorAll(".screen")];

links.forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !preview) return;
    const active = document.getElementById("shot-" + link.dataset.screen);
    if (!active?.complete || !active.naturalWidth) return;
    event.preventDefault();
    links.forEach((item) => item.removeAttribute("aria-current"));
    link.setAttribute("aria-current", "true");
    shots.forEach((shot) => {
      shot.classList.toggle("is-current", shot === active);
      if (shot === active) shot.removeAttribute("aria-hidden");
      else shot.setAttribute("aria-hidden", "true");
    });
    if (window.matchMedia("(max-width: 685px)").matches) {
      preview.scrollIntoView({ block: "nearest", behavior: motion.matches ? "auto" : "smooth" });
    }
  });
});
