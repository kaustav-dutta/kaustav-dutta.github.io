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
  const isCv = hash === "#cv";
  document.body.classList.toggle("research-view", isResearch);
  document.body.classList.toggle("cv-view", isCv);
  const isPublications = hash === "#publications";
  document.body.classList.toggle("publications-view", isPublications);
  document.body.classList.toggle("education-view", isEducation);
  document.body.classList.toggle("home-view", !isResearch && !isEducation && !isCv && !isPublications);
  heroTitle.textContent = isResearch ? "Research" : isEducation ? "Education" : isCv ? "CV" : isPublications ? "Publications" : homeTitle;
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

const setUpViewer = (viewer, viewClass, prefix, total, label) => {
  const page = viewer.querySelector(".cv-page");
  const count = viewer.querySelector(".cv-count");
  const buttons = viewer.querySelectorAll(".cv-button");
  let current = 1;

  const show = (number) => {
    current = Math.min(Math.max(number, 1), total);
    page.src = `${prefix}-${current}.png`;
    page.alt = `${label}, page ${current}`;
    count.textContent = `Page ${current} of ${total}`;
    buttons.forEach((button) => {
      button.disabled = Number(button.dataset.step) < 0 ? current === 1 : current === total;
    });
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => show(current + Number(button.dataset.step)));
  });

  document.addEventListener("keydown", (event) => {
    if (!document.body.classList.contains(viewClass)) return;
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });

  show(1);
};

setUpViewer(document.querySelector("#cv"), "cv-view", "cv-page", 3, "Curriculum vitae of Kaustav Dutta");
setUpViewer(document.querySelector("#publications"), "publications-view", "pub-page", 5, "List of publications and talks by Kaustav Dutta");

const traffic = document.querySelector(".page-traffic");

if (window.location.hostname === "kaustav-dutta.github.io") {
  fetch("https://abacus.jasoncameron.dev/hit/kaustav-dutta.github.io/page-traffic")
    .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
    .then(({ value }) => {
      traffic.querySelector("span").textContent = value.toLocaleString("en-US");
      traffic.hidden = false;
    })
    .catch(() => {});
}
