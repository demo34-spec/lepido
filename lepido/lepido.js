const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Ouvrir la navigation" : "Fermer la navigation");
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Ouvrir la navigation");
      primaryNav.classList.remove("is-open");
    }
  });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());

const filterButtons = document.querySelectorAll(".filter-button");
const speciesCards = document.querySelectorAll(".species-card");
const filterStatus = document.querySelector("#filter-status");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;

    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });

    speciesCards.forEach((card) => {
      const visible = filter === "all" || card.dataset.kind === filter;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    const category = filter === "all"
      ? (visibleCount === 1 ? "voisin affiché" : "voisins affichés")
      : filter === "butterfly"
        ? (visibleCount === 1 ? "papillon affiché" : "papillons affichés")
        : (visibleCount === 1 ? "papillon de nuit affiché" : "papillons de nuit affichés");
    if (filterStatus) filterStatus.textContent = `${visibleCount} ${category}.`;
  });
});

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("motion-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".intro-heading, .intro-copy, .fact, .species-card, .flower-image, .flower-copy, .life-step").forEach((item) => {
    item.classList.add("reveal");
    revealObserver.observe(item);
  });
}
