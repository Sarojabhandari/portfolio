// Dynamic copyright year
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll Progress Bar
const progressBar = document.createElement("div");
progressBar.className = "scroll-progress";
document.body.prepend(progressBar);

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${docHeight > 0 ? (scrollTop / docHeight) * 100 : 0}%`;
});

// Mobile Navigation Toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Theme Toggle (Dark Mode Default)
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;
const savedTheme = localStorage.getItem("theme") || "dark";

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  themeToggle.textContent = theme === "dark" ? "[light]" : "[dark]";
}

applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

// Active Nav Link Highlight
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a[href^='#']");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 140) current = sec.getAttribute("id");
  });
  navItems.forEach((item) => {
    item.classList.toggle("active", item.getAttribute("href") === `#${current}`);
  });
});

// Typing Role Switcher on .hero-subtitle
const subtitleEl = document.querySelector(".hero-subtitle");
const roles = [
  "Senior PHP Developer (CodeIgniter 4 / MMVC)",
  "CSIT & BCSNT Lecturer @ TU & Lincoln",
  "Backend Systems Architect (MySQL • MongoDB)"
];
let roleIdx = 0;
let charIdx = 0;
let deleting = false;

function typeLoop() {
  const currentRole = roles[roleIdx];
  subtitleEl.textContent = deleting
    ? currentRole.slice(0, charIdx--)
    : currentRole.slice(0, charIdx++);

  let delay = deleting ? 32 : 58;
  if (!deleting && charIdx > currentRole.length) {
    delay = 1800;
    deleting = true;
  } else if (deleting && charIdx < 0) {
    deleting = false;
    charIdx = 0;
    roleIdx = (roleIdx + 1) % roles.length;
    delay = 350;
  }
  setTimeout(typeLoop, delay);
}
if (subtitleEl) typeLoop();

// Hacker Character Scramble on Hover (Hero H1 & Logo)
function scrambleText(el) {
  const original = el.dataset.orig || el.textContent;
  el.dataset.orig = original;
  const chars = "01#$%@&*<>/[]{}";
  let iter = 0;

  clearInterval(el._scrambleTimer);
  el._scrambleTimer = setInterval(() => {
    el.textContent = original
      .split("")
      .map((ch, idx) => {
        if (ch === " ") return " ";
        if (idx < iter) return original[idx];
        return chars[Math.floor(Math.random() * chars.length)];
      })
      .join("");
    iter += 0.6;
    if (iter >= original.length) {
      el.textContent = original;
      clearInterval(el._scrambleTimer);
    }
  }, 24);
}

const heroH1 = document.querySelector(".hero h1");
if (heroH1) {
  heroH1.addEventListener("mouseenter", () => scrambleText(heroH1));
}

// Inject Embedded Live Terminal Box in Hero
const heroContent = document.querySelector(".hero-content");
if (heroContent) {
  const miniTerm = document.createElement("div");
  miniTerm.className = "hero-terminal";
  miniTerm.title = "Click to open interactive terminal";
  miniTerm.innerHTML = `
    <div class="hero-terminal-bar">
      <div class="hero-terminal-dots"><span></span><span></span><span></span></div>
      <span>zsh — status.json (click to launch shell)</span>
    </div>
    <div class="hero-terminal-body">
      <div><span class="t-cmd">Saroja@kathmandu:~$</span> cat status.json</div>
      <div>{ <span class="t-key">"focus"</span>: <span class="t-str">["PHP/CI4", "DBMS", "Academia"]</span>, <span class="t-key">"location"</span>: <span class="t-str">"KTM, NP"</span>, <span class="t-key">"cli"</span>: <span class="t-cmd">"Ctrl+K"</span> }</div>
    </div>
  `;
  heroContent.appendChild(miniTerm);
  miniTerm.addEventListener("click", () => openCLI());
}

// Spotlight Glow + Subtle 3D Tilt on Cards
const cards = document.querySelectorAll(
  ".about-card, .mini-card, .project-card, .skill-group, .timeline-item"
);

cards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);

    if (!card.classList.contains("timeline-item") && window.innerWidth > 820) {
      const rx = ((y - rect.height / 2) / rect.height) * -4;
      const ry = ((x - rect.width / 2) / rect.width) * 4;
      card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
    }
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

// Scroll-Reveal Animation
const revealTargets = document.querySelectorAll(
  ".section-title, .about-card, .timeline-item, .mini-card, .project-card, .skill-group, .contact-form"
);
revealTargets.forEach((el) => el.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), idx * 45);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);
revealTargets.forEach((el) => observer.observe(el));

// Contact Form Handler
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

  window.location.href = `mailto:Sarojapokhrel1551@gmail.com?subject=${subject}&body=${body}`;
  formStatus.textContent = "> Executing mailto protocol...";
  contactForm.reset();
});

// =========================================================
// Interactive Developer Terminal + Matrix Rain Easter Egg
// =========================================================
const cliHTML = `
  <button class="cli-fab" id="cliFab" aria-label="Open interactive terminal">
    <span>&gt;_ shell</span>
    <kbd>Ctrl+K</kbd>
  </button>

  <div class="cli-overlay" id="cliOverlay" role="dialog" aria-modal="true" aria-label="Developer Terminal">
    <div class="cli-window">
      <div class="cli-header">
        <div class="cli-dots"><span></span><span></span><span></span></div>
        <span>Saroja@kathmandu: ~/portfolio</span>
        <button class="cli-close" id="cliClose">[esc]</button>
      </div>
      <div class="cli-output" id="cliOutput">
        <div class="cli-line cli-amber">Welcome to Saroja Bhandari's Interactive Terminal v2.0</div>
        <div class="cli-line cli-muted">Type 'help' or click any command chip below. Try 'neofetch' or 'matrix'!</div>
      </div>
      <div class="cli-hints" id="cliHints">
        <button type="button" class="cli-hint-chip" data-cmd="neofetch">neofetch</button>
        <button type="button" class="cli-hint-chip" data-cmd="stack">stack</button>
        <button type="button" class="cli-hint-chip" data-cmd="teaching">teaching</button>
        <button type="button" class="cli-hint-chip" data-cmd="projects">projects</button>
        <button type="button" class="cli-hint-chip" data-cmd="contact">contact</button>
        <button type="button" class="cli-hint-chip" data-cmd="matrix">matrix</button>
      </div>
      <form class="cli-input-row" id="cliForm">
        <span class="cli-prompt">guest@Saroja:~$</span>
        <input type="text" class="cli-input" id="cliInput" placeholder="enter command..." autocomplete="off" />
      </form>
    </div>
  </div>
`;

document.body.insertAdjacentHTML("beforeend", cliHTML);

const cliFab = document.getElementById("cliFab");
const cliOverlay = document.getElementById("cliOverlay");
const cliClose = document.getElementById("cliClose");
const cliOutput = document.getElementById("cliOutput");
const cliForm = document.getElementById("cliForm");
const cliInput = document.getElementById("cliInput");

const commands = {
  help: () =>
    `Commands:\n` +
    `  neofetch  - System & engineer summary\n` +
    `  whoami    - Short bio\n` +
    `  stack     - Backend & database technologies\n` +
    `  teaching  - Undergraduate CSIT/BIT/BCSNT courses\n` +
    `  projects  - Enterprise & banking systems\n` +
    `  contact   - Email, GitHub & LinkedIn\n` +
    `  matrix    - Toggle Matrix digital rain\n` +
    `  theme     - Switch dark / light mode\n` +
    `  clear     - Clear terminal`,
  neofetch: () =>
    `  Saroja@kathmandu\n` +
    `  -----------------\n` +
    `  Role:     Senior PHP Developer & IT Lecturer\n` +
    `  Degree:   MSc CSIT (Tribhuvan University, 3.4 CGPA)\n` +
    `  Campus:   Bhaktapur Multiple Campus & Lincoln College\n` +
    `  Core:     PHP, CodeIgniter 4 (MMVC), MySQL, MongoDB\n` +
    `  Domain:   https://Sarojapokhrel.com.np`,
  whoami: () =>
    `Saroja Bhandari — Building large-scale backend systems by day & teaching CSIT/BIT/BCSNT students.`,
  stack: () =>
    `Backend:  PHP, CodeIgniter 4 (MMVC), CodeIgniter 3, RESTful APIs\n` +
    `Database: MySQL, MongoDB, Complex SQL Optimization\n` +
    `Workflow: GitLab, Jira, Postman`,
  teaching: () =>
    `Subjects Delivered:\n  • Web Technology\n  • Database Management Systems (DBMS)\n  • C, C++, and Java Programming`,
  projects: () =>
    `1. Reserve Bank of Malawi (RBM) Reporting Software (CI4, MySQL + MongoDB)\n` +
    `2. Sanima Bank Inventory Management System (CI3)\n` +
    `3. Enterprise ERP & E-Commerce REST APIs`,
  contact: () =>
    `Email:    Sarojapokhrel1551@gmail.com\n` +
    `GitHub:   https://github.com/Saroja1551\n` +
    `LinkedIn: https://www.linkedin.com/in/Saroja-pokhrel-811283187`,
  "sudo hire Saroja": () =>
    `[sudo] root access granted. Reach out directly at Sarojapokhrel1551@gmail.com!`
};

let matrixInterval = null;
function toggleMatrix() {
  const existing = document.getElementById("matrixCanvas");
  if (existing) {
    clearInterval(matrixInterval);
    existing.remove();
    return "Matrix mode disabled.";
  }

  const canvas = document.createElement("canvas");
  canvas.id = "matrixCanvas";
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const cols = Math.floor(canvas.width / 16);
  const drops = Array(cols).fill(1);
  const glyphs = "01アイウエオカキクケコPHP$SQL{}<>";

  matrixInterval = setInterval(() => {
    ctx.fillStyle = "rgba(7, 8, 13, 0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#00f5a0";
    ctx.font = "14px JetBrains Mono, monospace";

    drops.forEach((y, i) => {
      const ch = glyphs[Math.floor(Math.random() * glyphs.length)];
      ctx.fillText(ch, i * 16, y * 16);
      if (y * 16 > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    });
  }, 45);

  return "Matrix digital rain activated. Type 'matrix' again to stop.";
}

function openCLI() {
  cliOverlay.classList.add("open");
  cliInput.focus();
}

function closeCLI() {
  cliOverlay.classList.remove("open");
}

function printLine(text, className = "") {
  const div = document.createElement("div");
  div.className = `cli-line ${className}`;
  div.textContent = text;
  cliOutput.appendChild(div);
  cliOutput.scrollTop = cliOutput.scrollHeight;
}

function runCommand(raw) {
  printLine(`guest@Saroja:~$ ${raw}`, "cli-cmd");
  const cmd = raw.toLowerCase();

  if (cmd === "clear") {
    cliOutput.innerHTML = "";
  } else if (cmd === "theme") {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    printLine(`Theme switched to ${next} mode.`, "cli-cyan");
  } else if (cmd === "matrix") {
    printLine(toggleMatrix(), "cli-amber");
  } else if (commands[cmd]) {
    printLine(commands[cmd]());
  } else {
    printLine(`zsh: command not found: ${raw}. Type 'help'.`, "cli-muted");
  }
}

cliFab.addEventListener("click", openCLI);
cliClose.addEventListener("click", closeCLI);
cliOverlay.addEventListener("click", (e) => {
  if (e.target === cliOverlay) closeCLI();
});

document.querySelectorAll(".cli-hint-chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    runCommand(btn.dataset.cmd);
    cliInput.focus();
  });
});

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    cliOverlay.classList.contains("open") ? closeCLI() : openCLI();
  }
  if (e.key === "Escape" && cliOverlay.classList.contains("open")) {
    closeCLI();
  }
});

cliForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const raw = cliInput.value.trim();
  if (!raw) return;
  runCommand(raw);
  cliInput.value = "";
});