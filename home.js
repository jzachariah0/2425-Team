const clamp01 = (n) => Math.min(1, Math.max(0, n));

function initMissionScrub() {
  const el = document.getElementById("mission-copy");
  const section = document.getElementById("mission");
  if (!el || !section) return;

  const words = [...el.querySelectorAll(".mission-statement__word")];
  if (words.length === 0) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const paint = (progress) => {
    const n = Math.max(words.length, 1);
    words.forEach((word, index) => {
      const start = index / n;
      const span = 0.55 / n + 0.08;
      const local = clamp01((progress - start) / span);
      word.style.opacity = String(0.16 + local * 0.84);
    });
  };

  if (reduced) {
    paint(1);
    return;
  }

  paint(0);
  let ticking = false;
  const update = () => {
    ticking = false;
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const start = vh * 0.92;
    const end = vh * 0.28;
    paint(clamp01((start - rect.top) / Math.max(start - end, 1)));
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
}

function initReveal() {
  const nodes = document.querySelectorAll(".person");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    nodes.forEach((n) => n.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  nodes.forEach((n) => io.observe(n));
}

initMissionScrub();
initReveal();
