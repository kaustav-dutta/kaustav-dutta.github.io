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
const researchHashes = ["#research", "#instrumentation", "#ice-systematics", "#pone", "#project8", "#liquid-crystals"];

const jumpTo = (top) => window.scrollTo({ top, behavior: "instant" });

const albumApi = "https://api.github.com/repos/kaustav-dutta/kaustav-dutta.github.io/contents/travel";

const loadAlbum = async (album) => {
  if (album.dataset.loaded) return;
  album.dataset.loaded = "true";
  const status = album.querySelector(".album-status");
  status.textContent = "Loading photos…";
  try {
    const response = await fetch(`${albumApi}/${album.dataset.album}`);
    if (!response.ok) throw new Error(response.status);
    const photos = (await response.json()).filter((file) => /\.(jpe?g|png|gif|webp)$/i.test(file.name));
    const captions = await fetch(`travel/${album.dataset.album}/captions.json`, { cache: "no-cache" })
      .then((result) => (result.ok ? result.json() : {}))
      .catch(() => ({}));
    photos.forEach((file) => {
      const source = `travel/${album.dataset.album}/${encodeURIComponent(file.name)}`;
      const figure = document.createElement("figure");
      const view = document.createElement("a");
      const image = document.createElement("img");
      const save = document.createElement("a");
      view.href = source;
      view.target = "_blank";
      image.src = source;
      image.alt = `${album.dataset.title} photo`;
      image.loading = "lazy";
      save.href = source;
      save.download = file.name;
      save.className = "photo-save";
      save.textContent = "Save";
      view.append(image);
      figure.append(view);
      if (captions[file.name]) {
        const caption = document.createElement("figcaption");
        caption.textContent = captions[file.name];
        image.alt = captions[file.name];
        figure.append(caption);
      }
      figure.append(save);
      album.querySelector(".album-grid").append(figure);
    });
    status.textContent = photos.length ? "" : "Photos coming soon.";
    album.querySelector(".save-all").hidden = !photos.length;
  } catch (error) {
    delete album.dataset.loaded;
    status.textContent = "The photos could not be loaded. Please try again later.";
  }
};

document.querySelectorAll(".save-all").forEach((button) => {
  button.addEventListener("click", () => {
    button.closest(".album").querySelectorAll(".photo-save").forEach((link, index) => {
      setTimeout(() => link.click(), index * 500);
    });
  });
});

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
  const album = [...document.querySelectorAll(".album")].find((item) => hash === `#travel-${item.dataset.album}`);
  const isTravel = hash === "#travel" || Boolean(album);
  document.querySelector(".trips").hidden = Boolean(album);
  document.querySelectorAll(".album").forEach((item) => {
    item.hidden = item !== album;
  });
  if (album) loadAlbum(album);
  document.body.classList.toggle("travel-view", isTravel);
  const isTeaching = hash === "#teaching";
  document.body.classList.toggle("teaching-view", isTeaching);
  document.body.classList.toggle("education-view", isEducation);
  document.body.classList.toggle("home-view", !isResearch && !isEducation && !isCv && !isPublications && !isTravel && !isTeaching);
  heroTitle.textContent = isResearch ? "Research" : isEducation ? "Education" : isCv ? "CV" : isPublications ? "Publications & Talks" : isTravel ? (album ? album.dataset.title : "Travel blog") : isTeaching ? "Teaching & Mentoring" : homeTitle;
  requestAnimationFrame(() => {
    const target = ["#about", "#outreach"].includes(hash) ? document.querySelector(hash) : null;
    jumpTo(target ? target.getBoundingClientRect().top + window.scrollY : 0);
  });
};

window.addEventListener("hashchange", showView);
window.addEventListener("load", showView);
showView();

document.querySelector(".gallery-link").addEventListener("click", () => {
  document.querySelector("#publications figure").scrollIntoView({ behavior: "smooth" });
});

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
const trafficApi = "https://abacus.jasoncameron.dev";
const trafficSpace = "kaustav-dutta.github.io";

const dayKey = (date) => `day-${date.toISOString().slice(0, 10)}`;

const weekKey = (date) => {
  const thursday = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  thursday.setUTCDate(thursday.getUTCDate() + 4 - (thursday.getUTCDay() || 7));
  const year = thursday.getUTCFullYear();
  const week = Math.ceil(((thursday - Date.UTC(year, 0, 1)) / 86400000 + 1) / 7);
  return `week-${year}-${String(week).padStart(2, "0")}`;
};

const readCount = async (action, key) => {
  const response = await fetch(`${trafficApi}/${action}/${trafficSpace}/${key}`);
  if (action === "get" && response.status === 404) return 0;
  if (!response.ok) throw new Error(response.status);
  return (await response.json()).value;
};

const showTraffic = async () => {
  const now = new Date();
  const counts = {
    today: readCount("hit", dayKey(now)),
    yesterday: readCount("get", dayKey(new Date(now.getTime() - 86400000))),
    week: readCount("hit", weekKey(now)),
    year: readCount("hit", `year-${now.getUTCFullYear()}`),
  };
  const values = await Promise.all(Object.values(counts));
  Object.keys(counts).forEach((period, index) => {
    traffic.querySelector(`[data-period="${period}"]`).textContent = values[index].toLocaleString("en-US");
  });
  traffic.hidden = false;
};

if (window.location.hostname === "kaustav-dutta.github.io") {
  showTraffic().catch(() => {});
}

const lightbox = document.querySelector(".lightbox");

document.querySelectorAll(".talk-gallery a").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const image = lightbox.querySelector("img");
    image.src = link.href;
    image.alt = link.querySelector("img").alt;
    lightbox.querySelector("p").textContent = link.parentElement.querySelector("figcaption").textContent.replace(/^Fig: /, "");
    lightbox.showModal();
  });
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox || event.target.closest(".lightbox-close")) lightbox.close();
});

window.addEventListener("hashchange", () => lightbox.close());
