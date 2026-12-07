const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function applyTheme(theme) {
  root.dataset.theme = theme;
  const isLight = theme === "light";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  themeToggle.querySelector(".theme-icon").textContent = isLight ? "☾" : "☼";
}
const savedTheme = localStorage.getItem("tanmay-portfolio-theme");
applyTheme(savedTheme || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
  applyTheme(nextTheme);
  localStorage.setItem("tanmay-portfolio-theme", nextTheme);
});

function closeMenu() {
  navLinks.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });

const resumeModal = document.getElementById("resumeModal");
const projectModal = document.getElementById("projectModal");
document.getElementById("openResume").addEventListener("click", () => resumeModal.showModal());
document.getElementById("printResume").addEventListener("click", () => window.print());

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => button.closest("dialog").close());
});
[resumeModal, projectModal].forEach(dialog => {
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
});

const projectData = {
  petzy: {
    title: "Petzy — Online Pet Care Platform",
    category: "MCA SOFTWARE ENGINEERING PROJECT",
    description: "Petzy is planned as an online pet care appointment scheduling website for pet owners. It brings service discovery and appointment booking for veterinary consultation and grooming into one simple platform, with a place to maintain pet-related health information.",
    features: ["Pet owner-facing service and appointment scheduling flow", "Veterinary consultation and grooming service options", "Pet profile and health information tracking concept", "Layered backend structure using Controller, Service, Repository, and Model layers"],
    stack: ["Java", "Spring Boot", "Hibernate / JPA", "MySQL", "REST APIs", "HTML", "CSS"]
  },
  threads: {
    title: "Multithreaded C Program",
    category: "OPERATING SYSTEMS / SYSTEMS PROGRAMMING",
    description: "A C programming practice project created to understand how multiple threads can execute within a single process. The project helped explore concurrency, synchronization, and operating-system concepts through implementation.",
    features: ["One process containing multiple threads", "Practical exploration of concurrent execution", "Learning focus on synchronization and thread coordination", "Connects implementation with OS scheduling concepts"],
    stack: ["C", "POSIX Threads (if used — verify)", "Operating Systems", "Concurrency"]
  },
  backend: {
    title: "Java Backend Practice",
    category: "LEARNING IN PROGRESS",
    description: "A growing collection of practical backend development work focused on strengthening Java, Spring Boot, SQL, and REST API skills. Replace this description with the exact application, features, and outcomes once the project is finalized.",
    features: ["Java application development practice", "Spring Boot and REST API implementation practice", "SQL and relational database operations", "Focus on clean, maintainable code"],
    stack: ["Java", "Spring Boot", "SQL", "REST APIs"]
  }
};

document.querySelectorAll(".project-details").forEach(button => {
  button.addEventListener("click", () => {
    const project = projectData[button.dataset.project];
    if (!project) return;
    const body = document.getElementById("projectModalBody");
    body.innerHTML = `
      <p class="eyebrow">${project.category}</p>
      <h2 class="modal-project-title">${project.title}</h2>
      <p class="modal-project-copy">${project.description}</p>
      <h3>Key features & learning outcomes</h3>
      <ul class="modal-detail-list">${project.features.map(item => `<li>${item}</li>`).join("")}</ul>
      <h3>Tech stack</h3>
      <div class="tag-list">${project.stack.map(item => `<span>${item}</span>`).join("")}</div>`;
    projectModal.showModal();
  });
});

const CONTACT_ENDPOINT = "https://formsubmit.co/ajax/tanmaym55h@gmail.com";

document.getElementById("contactForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const feedback = document.getElementById("formFeedback");
  const submitButton = form.querySelector('button[type="submit"]');
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const honey = form.elements._honey ? form.elements._honey.value : "";
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (honey) return;

  if (name.length < 2) {
    feedback.textContent = "Please enter a name with at least 2 characters.";
    form.elements.name.focus();
    return;
  }
  if (!emailPattern.test(email)) {
    feedback.textContent = "Please enter a valid email address.";
    form.elements.email.focus();
    return;
  }
  if (message.length < 10) {
    feedback.textContent = "Please write a message of at least 10 characters.";
    form.elements.message.focus();
    return;
  }

  if (window.location.protocol === "file:") {
    feedback.textContent = "Please open this site via Live Server or a deployed URL (http/https) to send messages.";
    return;
  }

  const originalButtonHtml = submitButton.innerHTML;
  submitButton.disabled = true;
  submitButton.textContent = "Sending...";
  feedback.textContent = "";

  try {
    const response = await fetch(CONTACT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: `New portfolio message from ${name}`,
        _template: "table"
      })
    });

    const result = await response.json().catch(() => ({}));
    if (!response.ok || result.success === "false" || result.success === false) {
      throw new Error(result.message || "Unable to send message right now.");
    }

    feedback.textContent = `Thanks, ${name}! Your message has been sent.`;
    form.reset();
  } catch (error) {
    feedback.textContent = "Could not send message right now. Please try again or email tanmaym55h@gmail.com directly.";
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = originalButtonHtml;
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
