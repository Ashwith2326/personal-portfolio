const header = document.querySelector("#site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = [...document.querySelectorAll(".nav-links a")];
const sections = [...document.querySelectorAll("main section[id]")];
const backToTop = document.querySelector(".back-to-top");
const modal = document.querySelector("#project-modal");
const modalPreview = document.querySelector("#modal-preview");

function closeProjectModal() {
  if (!modal.open || modal.classList.contains("is-closing")) return;
  modal.classList.add("is-closing");
  window.setTimeout(() => {
    modal.classList.remove("is-closing");
    modal.close();
  }, 180);
}

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navLinks.classList.remove("open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("open", !isOpen);
});

navItems.forEach((link) => link.addEventListener("click", closeMenu));
window.addEventListener("resize", () => {
  if (window.innerWidth > 767) closeMenu();
});

function updateScrollState() {
  header.classList.toggle("scrolled", window.scrollY > 24);
  backToTop.classList.toggle("visible", window.scrollY > 600);
}

window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navItems.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-30% 0px -55% 0px", threshold: 0 });

sections.forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

document.querySelectorAll(".technology-item").forEach((item) => {
  const description = item.closest(".tech-section").querySelector(".technology-description");

  function showTechnologyDescription() {
    if (!description) return;
    description.textContent = item.dataset.description;
  }

  item.addEventListener("mouseenter", showTechnologyDescription);
  item.addEventListener("focus", showTechnologyDescription);
  item.addEventListener("click", () => {
    const grid = item.closest(".technology-grid");
    grid.querySelectorAll(".technology-item").forEach((other) => other.classList.remove("selected"));
    item.classList.add("selected");
    showTechnologyDescription();
  });
});

const projects = {
  "skill-gap": {
    number: "01",
    title: "Placement-Oriented Skill Gap Analyzer",
    description: "A Django-based application that compares students' existing skills with the skills required by selected companies and job roles. It identifies missing skills and provides learning recommendations to help students improve their placement readiness.",
    tags: ["Python", "Django", "SQLite", "HTML", "CSS"],
    github: "https://github.com/Ashwith2326/skill-gap-analysiser",
    live: ""
  },
  "fooddude": {
    number: "02",
    title: "FoodDude",
    description: "A Django-based food ordering application with food-ordering workflows, order history and order tracking pages.",
    tags: ["Python", "Django", "HTML", "CSS", "Database"],
    github: "https://github.com/Ashwith2326/fooddude",
    live: "https://fooddude-smoky.vercel.app"
  },
  "todo": {
    number: "03",
    title: "Django TODO Application",
    description: "A task management application with user authentication and the ability to create, view, update, delete and search tasks. It includes completion status and pending/completed task counts.",
    tags: ["Python", "Django", "SQLite", "HTML", "CSS"],
    github: "https://github.com/Ashwith2326/todolist_django",
    live: ""
  },
  "taskbubby": {
    number: "04",
    title: "TaskBubby",
    description: "A React-based task management application that allows users to add, update, delete and manage tasks. It uses browser LocalStorage to preserve tasks between sessions.",
    tags: ["React", "JavaScript", "HTML", "CSS", "LocalStorage"],
    github: "https://github.com/Ashwith2326/TaskBubby",
    live: ""
  },
  "forest-fire": {
    number: "05",
    title: "Forest Fire FWI Prediction",
    description: "Machine learning project details are pending confirmation. The dataset, preprocessing, model, evaluation and repository details should be added only after they are verified.",
    tags: ["Machine Learning", "Details Pending"],
    github: "",
    live: ""
  }
};

document.querySelectorAll(".details-button").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    if (!project) return;

    document.querySelector("#modal-project-number").textContent = project.number;
    document.querySelector("#modal-title").textContent = project.title;
    document.querySelector("#modal-description").textContent = project.description;
    const artwork = button.closest(".project-row").querySelector(".project-image").cloneNode(true);
    artwork.classList.add("modal-artwork");
    modalPreview.replaceChildren(artwork);

    const tags = document.querySelector("#modal-tags");
    tags.replaceChildren();
    project.tags.forEach((tag) => {
      const item = document.createElement("li");
      item.textContent = tag;
      tags.appendChild(item);
    });

    const links = document.querySelector("#modal-links");
    links.replaceChildren();
    if (project.github) {
      const github = document.createElement("a");
      github.href = project.github;
      github.target = "_blank";
      github.rel = "noopener noreferrer";
      github.textContent = "GitHub ↗";
      links.appendChild(github);
    }
    if (project.live) {
      const live = document.createElement("a");
      live.href = project.live;
      live.target = "_blank";
      live.rel = "noopener noreferrer";
      live.textContent = "Live Demo ↗";
      links.appendChild(live);
    }

    modal.showModal();
  });
});

document.querySelector(".modal-close").addEventListener("click", closeProjectModal);
modal.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeProjectModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !modal.open) return;
  event.preventDefault();
  closeProjectModal();
});
modal.addEventListener("click", (event) => {
  const bounds = modal.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
    closeProjectModal();
  }
});
