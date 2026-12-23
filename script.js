const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const yearLabel = document.querySelector("#year");
const menuClose = document.querySelector(".menu-close");

const setMenu = (open) => {
  menuToggle.setAttribute("aria-expanded", String(open));
  siteNav.classList.toggle("open", open);
};

menuToggle.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

menuClose.addEventListener("click", () => {
  setMenu(false);
  menuToggle.focus();
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("click", (event) => {
  if (!siteNav.contains(event.target) && !menuToggle.contains(event.target)) {
    setMenu(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

yearLabel.textContent = new Date().getFullYear();

const heroTitle = document.querySelector("#hero-title");
const homeTitle = heroTitle.textContent;
const researchHashes = ["#research", "#instrumentation"];

const jumpTo = (top) => window.scrollTo({ top, behavior: "instant" });

const showView = () => {
  const { hash } = window.location;
  if (hash === "#main") return;
  const isResearch = researchHashes.includes(hash);
  document.body.classList.toggle("research-view", isResearch);
  document.body.classList.toggle("home-view", !isResearch);
  heroTitle.textContent = isResearch ? "Research" : homeTitle;
  requestAnimationFrame(() => {
    const target = ["#about", "#outreach"].includes(hash) ? document.querySelector(hash) : null;
    jumpTo(target ? target.getBoundingClientRect().top + window.scrollY : 0);
  });
};

document.querySelector('.site-footer a[href="#top"]:last-child').addEventListener("click", (event) => {
  event.preventDefault();
  window.scrollTo({ top: 0 });
});

window.addEventListener("hashchange", showView);
window.addEventListener("load", showView);
showView();
