// Reveals, the room tabs, the screenshot lightbox and the pillar light.
// Scroll-linked motion itself lives in CSS (animation-timeline).

document.getElementById("year").textContent = new Date().getFullYear();

const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Room tabs: swap the screenshot, its caption and its alt text.
const room = document.getElementById("room");
const roomCap = document.getElementById("roomCap");
const roomFrame = room.parentElement;
const tabs = [...document.querySelectorAll(".tabs [role=tab]")];
function select(tab) {
  tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
  room.classList.add("swap");
  const next = new Image();
  next.src = tab.dataset.src;
  next.decode().catch(() => {}).finally(() => {
    room.src = tab.dataset.src;
    room.alt = tab.dataset.alt;
    roomFrame.dataset.shot = tab.dataset.src;
    roomCap.textContent = tab.dataset.cap;
    requestAnimationFrame(() => room.classList.remove("swap"));
  });
}
tabs.forEach((t, i) => {
  t.addEventListener("click", () => select(t));
  t.addEventListener("keydown", (e) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); select(n); }
  });
});

// Lightbox: any element with data-shot opens its screenshot full size.
const box = document.getElementById("lightbox");
const boxImg = document.getElementById("lbImg");
document.querySelectorAll("[data-shot]").forEach((el) => el.addEventListener("click", () => {
  boxImg.src = el.dataset.shot;
  boxImg.alt = el.querySelector("img")?.alt ?? "";
  box.showModal();
}));
box.addEventListener("click", (e) => { if (e.target === box) box.close(); });

// Pillars: the gold light follows the pointer.
document.querySelectorAll(".pillar").forEach((p) => p.addEventListener("pointermove", (e) => {
  const r = p.getBoundingClientRect();
  p.style.setProperty("--mx", `${e.clientX - r.left}px`);
  p.style.setProperty("--my", `${e.clientY - r.top}px`);
}));
