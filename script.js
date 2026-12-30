const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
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

const heroTitle = document.querySelector("#hero-title");
const homeTitle = heroTitle.textContent;
const researchHashes = ["#research", "#instrumentation"];

const jumpTo = (top) => window.scrollTo({ top, behavior: "instant" });

const showView = () => {
  const { hash } = window.location;
  if (hash === "#main") return;
  if (hash === "#contact") {
    if (!document.body.className) document.body.classList.add("home-view");
    requestAnimationFrame(() => document.querySelector(hash).scrollIntoView({ behavior: "instant" }));
    return;
  }
  const isResearch = researchHashes.includes(hash);
  const isEducation = hash === "#education";
  document.body.classList.toggle("research-view", isResearch);
  document.body.classList.toggle("education-view", isEducation);
  document.body.classList.toggle("home-view", !isResearch && !isEducation);
  heroTitle.textContent = isResearch ? "Research" : isEducation ? "Education" : homeTitle;
  requestAnimationFrame(() => {
    const target = ["#about", "#outreach"].includes(hash) ? document.querySelector(hash) : null;
    jumpTo(target ? target.getBoundingClientRect().top + window.scrollY : 0);
  });
};

window.addEventListener("hashchange", showView);
window.addEventListener("load", showView);
showView();

document.querySelector(".to-top").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
