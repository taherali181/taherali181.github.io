const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Intro and progressive reveals. This intentionally does not wait for remote
// fonts or other network resources, so the site can never get trapped here.
window.setTimeout(() => document.querySelector(".boot-screen")?.classList.add("done"), reducedMotion ? 0 : 850);
document.querySelectorAll(".hero .reveal, .hero .reveal-word").forEach((el, index) => {
  window.setTimeout(() => el.classList.add("in-view"), reducedMotion ? 0 : 1050 + index * 115);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);
document.querySelectorAll("main .reveal:not(.hero .reveal), .project").forEach((el) => revealObserver.observe(el));

// Mobile navigation
const menuButton = document.querySelector(".menu-button");
const mobileNav = document.querySelector(".mobile-nav");
function setMenu(open) {
  menuButton?.setAttribute("aria-expanded", String(open));
  mobileNav?.setAttribute("aria-hidden", String(!open));
  mobileNav?.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
  const label = menuButton?.querySelector("span");
  if (label) label.textContent = open ? "Close" : "Menu";
}
menuButton?.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
mobileNav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

// Custom cursor and soft magnetic movement, limited to precise pointers.
if (window.matchMedia("(pointer: fine)").matches && !reducedMotion) {
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  let mouseX = -50, mouseY = -50, ringX = -50, ringY = -50;
  window.addEventListener("mousemove", (event) => {
    mouseX = event.clientX; mouseY = event.clientY;
    dot.style.left = `${mouseX}px`; dot.style.top = `${mouseY}px`;
  });
  function renderCursor() {
    ringX += (mouseX - ringX) * 0.14; ringY += (mouseY - ringY) * 0.14;
    ring.style.left = `${ringX}px`; ring.style.top = `${ringY}px`;
    requestAnimationFrame(renderCursor);
  }
  renderCursor();
  document.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("mouseenter", () => ring.classList.add("hover"));
    el.addEventListener("mouseleave", () => ring.classList.remove("hover"));
  });
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (event) => {
      const rect = el.getBoundingClientRect();
      el.style.transform = `translate(${(event.clientX - rect.left - rect.width / 2) * 0.12}px, ${(event.clientY - rect.top - rect.height / 2) * 0.12}px)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  });
}

// A low-key signal field that responds to the pointer without distracting from the title.
const canvas = document.querySelector("#signal-field");
const ctx = canvas?.getContext("2d");
if (canvas && ctx) {
  let width = 0, height = 0, pointerX = 0.68, pointerY = 0.42;
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth; height = canvas.clientHeight;
    canvas.width = width * dpr; canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);
  canvas.parentElement.addEventListener("pointermove", (event) => {
    const rect = canvas.getBoundingClientRect();
    pointerX = (event.clientX - rect.left) / rect.width;
    pointerY = (event.clientY - rect.top) / rect.height;
  });
  function draw(time = 0) {
    ctx.clearRect(0, 0, width, height);
    const spacing = width < 600 ? 42 : 58;
    for (let x = spacing / 2; x < width; x += spacing) {
      for (let y = 120; y < height - 30; y += spacing) {
        const dx = x - pointerX * width, dy = y - pointerY * height;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const influence = Math.max(0, 1 - distance / 260);
        const wave = Math.sin(time * 0.0007 + x * 0.012 + y * 0.01) * 1.8;
        ctx.beginPath();
        ctx.arc(x + (dx / Math.max(distance, 1)) * influence * 14, y + wave, 0.75 + influence * 1.6, 0, Math.PI * 2);
        ctx.fillStyle = influence > .45 ? `rgba(231,255,67,${.18 + influence * .42})` : "rgba(238,234,222,.13)";
        ctx.fill();
      }
    }
    if (!reducedMotion) requestAnimationFrame(draw);
  }
  draw();
}

document.querySelector("#year").textContent = String(new Date().getFullYear());
