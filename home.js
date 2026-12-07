const VIDEOS = [
  "/videos/LTX_2.3_i2v_00030_.mp4",
  "/videos/LTX_2.3_i2v_00032_.mp4",
  "/videos/LTX_2.3_i2v_00033_.mp4",
  "/videos/LTX_2.3_i2v_00034_.mp4",
  "/videos/LTX_2.3_i2v_00035_.mp4",
  "/videos/LTX_2.3_i2v_00036_.mp4",
];

function resume(video) {
  if (video && video.paused && !video.ended && !document.hidden) {
    void video.play().catch(() => {});
  }
}

function initVideoPlaylist(urls) {
  const stack = document.getElementById("hero-videos");
  const fallback = document.querySelector(".hero-image");
  if (!stack || urls.length === 0) return;
  if (fallback) fallback.remove();

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || urls.length === 1) {
    const video = document.createElement("video");
    video.className = "hero-video active";
    video.src = urls[0];
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "auto";
    video.setAttribute("aria-hidden", "true");
    video.addEventListener("pause", () => resume(video));
    stack.appendChild(video);
    resume(video);
    return;
  }

  const slots = [0, 1].map((slot) => {
    const video = document.createElement("video");
    video.className = `hero-video${slot === 0 ? " active" : ""}`;
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    video.setAttribute("aria-hidden", "true");
    stack.appendChild(video);
    return video;
  });

  let activeSlot = 0;
  let slotIndexes = [0, 1 % urls.length];
  let switching = false;

  const applySrc = (slot) => {
    slots[slot].src = urls[slotIndexes[slot]];
  };
  applySrc(0);
  applySrc(1);
  resume(slots[0]);

  const advanceFrom = async (finishedSlot) => {
    if (finishedSlot !== activeSlot || switching) return;
    switching = true;
    const incomingSlot = finishedSlot === 0 ? 1 : 0;
    const incoming = slots[incomingSlot];
    incoming.currentTime = 0;
    try {
      await incoming.play();
      slots[activeSlot].classList.remove("active");
      incoming.classList.add("active");
      activeSlot = incomingSlot;
      window.setTimeout(() => {
        slotIndexes[finishedSlot] = (slotIndexes[incomingSlot] + 1) % urls.length;
        applySrc(finishedSlot);
        switching = false;
      }, 500);
    } catch {
      switching = false;
      window.setTimeout(() => void advanceFrom(finishedSlot), 250);
    }
  };

  slots.forEach((video, slot) => {
    video.addEventListener("ended", () => void advanceFrom(slot));
    video.addEventListener("pause", () => {
      if (activeSlot === slot && !switching) resume(slots[slot]);
    });
  });

  const resumeActive = () => resume(slots[activeSlot]);
  document.addEventListener("visibilitychange", resumeActive);
  window.addEventListener("focus", resumeActive);
}

function initRadar() {
  const canvas = document.getElementById("radar-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const WIDTH = 660;
  const HEIGHT = 700;
  const walls = [
    [[10, 10], [80, 10], [80, 40], [110, 40], [110, 10], [200, 10], [200, 40], [230, 40], [230, 10], [420, 10], [420, 60], [480, 60], [480, 10], [650, 10], [650, 690], [440, 690], [440, 650], [400, 650], [400, 690], [10, 690], [10, 10]],
    [[540, 120], [620, 120], [620, 150], [540, 150]],
    [[130, 190], [210, 190], [210, 260], [130, 260]],
    [[220, 190], [290, 190], [290, 260], [220, 260]],
    [[30, 380], [220, 380], [220, 450], [30, 450]],
  ];

  let animationFrame = 0;
  let last = performance.now();
  let driftTime = Math.random() * 1000;
  let mouseActive = false;
  const mouse = { x: 500, y: 300 };
  const player = { x: 400, y: 300, targetAngle: 0, angle: 0, range: 170, arc: 0.42 };

  class Guard {
    constructor(x, y, baseAngle, arc, range, speed, swing) {
      this.x = x;
      this.y = y;
      this.baseAngle = baseAngle;
      this.arc = arc;
      this.range = range;
      this.speed = speed;
      this.swing = swing;
      this.time = Math.random() * 1000;
    }
    update(delta) {
      this.time += delta;
    }
    draw() {
      const angle = this.baseAngle + Math.sin(this.time * this.speed) * this.swing;
      const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.range);
      gradient.addColorStop(0, "rgba(255,60,60,.5)");
      gradient.addColorStop(1, "rgba(255,60,60,0)");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.arc(this.x, this.y, this.range, angle - this.arc, angle + this.arc);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.fillStyle = "#ff2d2d";
      ctx.shadowColor = "rgba(255,45,45,.9)";
      ctx.shadowBlur = 10;
      ctx.arc(this.x, this.y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  const guards = [
    new Guard(150, 95, Math.PI * 0.65, 0.55, 150, 0.0009, 0.5),
    new Guard(110, 415, -Math.PI * 0.25, 0.55, 150, 0.0011, 0.55),
    new Guard(560, 200, Math.PI, 0.5, 140, 0.001, 0.45),
  ];

  const drawWalls = () => {
    ctx.strokeStyle = "#b8b8b8";
    ctx.lineWidth = 2;
    ctx.shadowColor = "rgba(200,200,200,.4)";
    ctx.shadowBlur = 6;
    walls.forEach((polygon) => {
      ctx.beginPath();
      polygon.forEach(([x, y], index) => {
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    });
    ctx.shadowBlur = 0;
  };

  const drawPlayer = (delta) => {
    driftTime += delta * 0.0006;
    if (!mouseActive) {
      player.x = 400 + Math.sin(driftTime) * 80;
      player.y = 330 + Math.cos(driftTime * 0.8) * 60;
      mouse.x = player.x + Math.cos(driftTime * 1.3) * 140;
      mouse.y = player.y + Math.sin(driftTime * 1.3) * 140;
    }
    player.targetAngle = Math.atan2(mouse.y - player.y, mouse.x - player.x);
    let difference = player.targetAngle - player.angle;
    while (difference > Math.PI) difference -= Math.PI * 2;
    while (difference < -Math.PI) difference += Math.PI * 2;
    player.angle += difference * 0.08;

    const gradient = ctx.createRadialGradient(player.x, player.y, 0, player.x, player.y, player.range);
    gradient.addColorStop(0, "rgba(255,255,255,.55)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(player.x, player.y);
    ctx.arc(player.x, player.y, player.range, player.angle - player.arc, player.angle + player.arc);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.fillStyle = "#fff";
    ctx.shadowColor = "rgba(255,255,255,.9)";
    ctx.shadowBlur = 12;
    ctx.arc(player.x, player.y, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  };

  const frame = (now) => {
    const delta = Math.min(now - last, 40);
    last = now;
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    guards.forEach((g) => g.update(delta));
    guards.forEach((g) => g.draw());
    drawPlayer(delta);
    drawWalls();
    animationFrame = requestAnimationFrame(frame);
  };

  canvas.addEventListener("pointermove", (event) => {
    const bounds = canvas.getBoundingClientRect();
    mouse.x = (event.clientX - bounds.left) * (WIDTH / bounds.width);
    mouse.y = (event.clientY - bounds.top) * (HEIGHT / bounds.height);
    mouseActive = true;
  });
  canvas.addEventListener("pointerleave", () => {
    mouseActive = false;
  });

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    animationFrame = requestAnimationFrame(frame);
  } else {
    drawWalls();
  }

  window.addEventListener("pagehide", () => cancelAnimationFrame(animationFrame), { once: true });
}

function initMenu() {
  const menu = document.getElementById("site-menu");
  if (!menu) return;
  const open = () => {
    menu.hidden = false;
    menu.classList.add("is-open");
  };
  const close = () => {
    menu.classList.remove("is-open");
    menu.hidden = true;
  };
  document.querySelectorAll("[data-menu-open]").forEach((el) => el.addEventListener("click", open));
  document.querySelectorAll("[data-menu-close]").forEach((el) => el.addEventListener("click", close));
  menu.addEventListener("click", (e) => {
    if (e.target === menu) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

initVideoPlaylist(VIDEOS);
initRadar();
initMenu();
