console.log("JavaScript is linked and working.");

const year = document.getElementById("year");
year.textContent = new Date().getFullYear();

const roles = ["education", "instructional design", "software development"];
const role = document.getElementById("role");
let roleIndex = 0;

setInterval(function () {
  roleIndex = (roleIndex + 1) % roles.length;
  role.textContent = roles[roleIndex];
}, 2500);

const themeButton = document.getElementById("theme-toggle");

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeButton.textContent = isDark ? "☀️" : "🌙";
  themeButton.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeButton.title = isDark ? "Switch to light mode" : "Switch to dark mode";
}

applyTheme(localStorage.getItem("theme") === "dark" ? "dark" : "light");

themeButton.addEventListener("click", function () {
  const theme = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(theme);
  localStorage.setItem("theme", theme);
});

const menuButton = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuButton.addEventListener("click", function () {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

nav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const projects = [
  {
    title: "Atuah Farm AI",
    description: "Agricultural intelligence designed to help farmers protect crops and find better markets.",
    image: "image/Farm%20Ai.png",
  },
  {
    title: "Farm AI Mobile Assistant",
    description: "A mobile-first farming assistant with conversational crop guidance.",
    image: "image/Farm%20Ai%202.png",
  },
  {
    title: "Pharmacist Hub Inbox",
    description: "A pharmacy workflow for reviewing prescriptions and preparing medicine orders.",
    image: "image/inbox.png",
  },
  {
    title: "RS Mini Market",
    description: "An online shopping experience for browsing products, prices, and availability.",
    image: "image/Screenshot%202026-09-23%20150353.png",
  },
  {
    title: "Pharmacy Manager Stock",
    description: "An inventory interface for tracking medicine quantities and expiry dates.",
    image: "image/stock.png",
  },
];

const projectList = document.getElementById("project-list");

projects.forEach(function (project) {
  const card = document.createElement("article");
  const image = document.createElement("img");
  const copy = document.createElement("div");
  const title = document.createElement("h3");
  const description = document.createElement("p");

  card.className = "project-card";
  image.src = project.image;
  image.alt = project.title;
  image.loading = "lazy";
  copy.className = "project-card-copy";
  title.textContent = project.title;
  description.textContent = project.description;
  copy.append(title, description);
  card.append(image, copy);
  projectList.appendChild(card);
});

const duplicateProjects = projectList.cloneNode(true);
duplicateProjects.removeAttribute("id");
duplicateProjects.setAttribute("aria-hidden", "true");
projectList.after(duplicateProjects);

console.log("Built " + projects.length + " project cards.");

const form = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email");
  const message = document.getElementById("message").value.trim();

  if (name === "") {
    showFormMessage("Please type your name.", "error");
  } else if (!email.checkValidity()) {
    showFormMessage("Please type a valid email address.", "error");
  } else if (message.length < 10) {
    showFormMessage("Your message is a bit short. Tell me a little more!", "error");
  } else {
    showFormMessage("Thanks, " + name + ". This form is not connected to email yet, so your message was not sent.", "notice");
  }
});

function showFormMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = "form-message " + type;
}

const backToTop = document.getElementById("back-to-top");

function updateBackToTop() {
  backToTop.classList.toggle("show", window.scrollY > 400);
}

window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
