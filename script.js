// ============================================================
// DATA — edit these to update site content quickly
// ============================================================
const SKILLS = [
  { name: "C++",              level: 80 },
  { name: "C",                 level: 75 },
  { name: "Python",            level: 65 },
  { name: "ASP.NET Core MVC",  level: 60 },
  { name: "Entity Framework",  level: 55 },
  { name: "SQL Server",        level: 60 },
  { name: "JavaScript",        level: 55 },
  { name: "HTML / CSS",        level: 70 },
];

const TYPED_LINES = [
  "whoami",
  "cat about.txt",
  "./run_portfolio.sh",
];

// ============================================================
// FOOTER YEAR
// ============================================================
document.getElementById("year").textContent = new Date().getFullYear();

// ============================================================
// MOBILE NAV TOGGLE
// ============================================================
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ============================================================
// HERO TERMINAL TYPING EFFECT
// ============================================================
const typedEl = document.getElementById("typedLine");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function typeLoop() {
  if (prefersReducedMotion) {
    typedEl.textContent = TYPED_LINES[0];
    return;
  }

  let lineIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const current = TYPED_LINES[lineIndex];

    if (!deleting) {
      charIndex++;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = false;
        setTimeout(() => { deleting = true; tick(); }, 1400);
        return;
      }
    } else {
      charIndex--;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        lineIndex = (lineIndex + 1) % TYPED_LINES.length;
      }
    }

    setTimeout(tick, deleting ? 35 : 65);
  }

  tick();
}
typeLoop();

// ============================================================
// SKILLS DIAGNOSTIC PANEL — render + animate bars on scroll into view
// ============================================================
const diagBody = document.getElementById("diagBody");

SKILLS.forEach((skill) => {
  const row = document.createElement("div");
  row.className = "diag-row";
  row.innerHTML = `
    <span class="diag-name">${skill.name}</span>
    <span class="diag-track"><span class="diag-fill" data-level="${skill.level}" style="width:0%"></span></span>
    <span class="diag-pct">${skill.level}%</span>
  `;
  diagBody.appendChild(row);
});

const fills = document.querySelectorAll(".diag-fill");

const diagObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        fills.forEach((fill) => {
          fill.style.width = fill.dataset.level + "%";
        });
        diagObserver.disconnect();
      }
    });
  },
  { threshold: 0.3 }
);

const diagPanel = document.querySelector(".diag-panel");
if (diagPanel) diagObserver.observe(diagPanel);

// ============================================================
// SCROLL-REVEAL for sections
// ============================================================
const revealTargets = document.querySelectorAll(".section, .hero");
revealTargets.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(16px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);
revealTargets.forEach((el) => revealObserver.observe(el));

// ============================================================
// CONTACT FORM (front-end only — wire up to a backend/service later)
// ============================================================
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  if (!name || !email || !message) {
    formNote.style.color = "#B5473C";
    formNote.textContent = "Please fill in every field before sending.";
    return;
  }

  // Placeholder behaviour — replace with a real submit (e.g. fetch to
  // Formspree, EmailJS, or your own backend) when you're ready.
  console.log("Contact form submission:", { name, email, message });

  formNote.style.color = "#3E7A52";
  formNote.textContent = `Thanks, ${name.split(" ")[0]} — this form is a placeholder, so wire it up to an email service to actually receive messages.`;
  contactForm.reset();
});

// ============================================================
// ACTIVE NAV LINK ON SCROLL
// ============================================================
const sections = document.querySelectorAll("main .section, .hero");
const navLinks = document.querySelectorAll(".nav-links a");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.style.color = link.getAttribute("href") === `#${id}` ? "var(--blueprint-deep)" : "";
        });
      }
    });
  },
  { threshold: 0.5 }
);
sections.forEach((sec) => { if (sec.id) navObserver.observe(sec); });