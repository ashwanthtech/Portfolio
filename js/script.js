/* =====================================================
   ASHWANTH MK PORTFOLIO - script.js
   Plain JavaScript, no libraries.
   Edit the DATA section (below) to add your own
   skills, achievements, projects, certificates, events.
   ===================================================== */

/* =====================================================
   PART 1: YOUR DATA - EDIT THIS PART
   ===================================================== */

/* ---- SKILLS: level is 0-100. Delete any you haven't learned. ---- */
const defaultSkills = [
  { name: "C",                  category: "Programming Languages", level: 40 },
  { name: "Python",             category: "Programming Languages", level: 35 },
  { name: "Java",               category: "Programming Languages", level: 20 },
  { name: "JavaScript",         category: "Programming Languages", level: 25 },

  { name: "HTML",               category: "Web Development", level: 50 },
  { name: "CSS",                category: "Web Development", level: 40 },
  { name: "JavaScript (Web)",   category: "Web Development", level: 25 },

  { name: "Data Structures & Algorithms", category: "CS Fundamentals", level: 15 },
  { name: "Object-Oriented Programming",  category: "CS Fundamentals", level: 20 },
  { name: "Database Management Systems",  category: "CS Fundamentals", level: 15 },
  { name: "Computer Networks",            category: "CS Fundamentals", level: 10 },
  { name: "Operating Systems",            category: "CS Fundamentals", level: 10 },

  { name: "Git & GitHub",       category: "Tools & Platforms", level: 20 },
  { name: "VS Code",            category: "Tools & Platforms", level: 50 },
  { name: "MySQL",              category: "Tools & Platforms", level: 15 },
  { name: "Linux Basics",       category: "Tools & Platforms", level: 10 }
];

const skillCategories = [
  "Programming Languages", "Web Development", "CS Fundamentals", "Tools & Platforms"
];

/* ---- ACHIEVEMENTS ----
   Everything here is a SAMPLE PLACEHOLDER. Replace the title, description,
   date, proof image and link with REAL achievements. Delete the ones you
   don't have. Set sample: false once a card is real (hides the SAMPLE ribbon). */
const achievements = [
  { category: "Academic", icon: "📚", sample: true,
    title: "Sample: Semester Result / Subject Topper",
    description: "Describe a real academic result or recognition here.",
    date: "Academic Year 2026-27", proof: "", link: "" },
  { category: "Academic", icon: "🏅", sample: true,
    title: "Sample: Department Recognition",
    description: "Add a real department-level recognition or award here.",
    date: "[Add date]", proof: "", link: "" },

  { category: "Programming", icon: "💻", sample: true,
    title: "Sample: HackerRank Problems Solved",
    description: "Write how many problems you actually solved and in which language.",
    date: "[Add date]", proof: "", link: "https://www.hackerrank.com/" },
  { category: "Programming", icon: "🧩", sample: true,
    title: "Sample: Beginner Coding Challenge",
    description: "Describe a real challenge you completed or contest you joined.",
    date: "[Add date]", proof: "", link: "" },

  { category: "Projects", icon: "🛠️", sample: true,
    title: "Sample: Built a Personal Portfolio Website",
    description: "This very website can count once you've made it your own.",
    date: "[Add date]", proof: "", link: "" },
  { category: "Projects", icon: "🧮", sample: true,
    title: "Sample: Mini Project (Calculator / Student System)",
    description: "Describe a real mini project you built and what you learned.",
    date: "[Add date]", proof: "", link: "" },

  { category: "Technical Events", icon: "⚡", sample: true,
    title: "Sample: Hackathon / Coding Event Participation",
    description: "Add the real event name, your role and what your team built.",
    date: "[Add date]", proof: "", link: "" },
  { category: "Technical Events", icon: "🎤", sample: true,
    title: "Sample: Attended a Technical Workshop",
    description: "Name the workshop, organiser and key takeaway.",
    date: "[Add date]", proof: "", link: "" },

  { category: "Learning", icon: "🎓", sample: true,
    title: "Sample: Completed an Online Course (e.g. NPTEL)",
    description: "Add the real course name, platform and score if any.",
    date: "[Add date]", proof: "", link: "" },
  { category: "Learning", icon: "🌱", sample: true,
    title: "Sample: Learned a New Programming Language",
    description: "Say which language and a small program you made with it.",
    date: "[Add date]", proof: "", link: "" },

  { category: "Leadership", icon: "🤝", sample: true,
    title: "Sample: Volunteered at a College Tech Event",
    description: "Describe the real event and what you helped with.",
    date: "[Add date]", proof: "", link: "" },
  { category: "Leadership", icon: "👥", sample: true,
    title: "Sample: Peer-Learning / Coding Club Activity",
    description: "Describe a real session or club you took part in.",
    date: "[Add date]", proof: "", link: "" }
];

/* ---- PROJECTS: add real github/demo links. Leave "" if not ready. ---- */
const projects = [
  { icon: "🌐", title: "Personal Portfolio Website", tech: ["HTML", "CSS", "JavaScript"],
    description: "A responsive portfolio to showcase my learning journey, projects and achievements.", github: "", demo: "" },
  { icon: "🧮", title: "Simple Calculator", tech: ["HTML", "CSS", "JavaScript"],
    description: "A calculator that handles basic arithmetic and practises DOM events.", github: "", demo: "" },
  { icon: "🗂️", title: "Student Record Management System", tech: ["Python"],
    description: "A command-line app to add, search, update and delete student records.", github: "", demo: "" },
  { icon: "✅", title: "To-Do List Application", tech: ["JavaScript", "HTML", "CSS"],
    description: "Add, complete and delete tasks, saved in the browser using localStorage.", github: "", demo: "" },
  { icon: "📖", title: "Library Management System", tech: ["Python", "MySQL"],
    description: "Manage books and members with a MySQL database behind a Python program.", github: "", demo: "" },
  { icon: "🎲", title: "Number Guessing Game", tech: ["Python"],
    description: "The computer picks a number and gives hints until you guess it.", github: "", demo: "" },
  { icon: "❌", title: "Tic-Tac-Toe Game", tech: ["HTML", "CSS", "JavaScript"],
    description: "A two-player game with win detection, built to practise logic and arrays.", github: "", demo: "" }
];

/* ---- CERTIFICATES: sample placeholders ---- */
const certificates = [
  { icon: "💻", title: "Sample: Programming Certificate",      org: "[Issuing organisation]", date: "[Month Year]" },
  { icon: "🐍", title: "Sample: Python Certification",         org: "[Issuing organisation]", date: "[Month Year]" },
  { icon: "🌐", title: "Sample: Web Development Certificate",  org: "[Issuing organisation]", date: "[Month Year]" },
  { icon: "🗄️", title: "Sample: Database Certificate",         org: "[Issuing organisation]", date: "[Month Year]" },
  { icon: "🛠️", title: "Sample: Technical Workshop Certificate", org: "[Organiser]",          date: "[Month Year]" },
  { icon: "🎓", title: "Sample: Online Course Completion",     org: "[Platform]",             date: "[Month Year]" }
];

/* ---- ACTIVITIES (timeline): sample placeholders ---- */
const activities = [
  { type: "Workshop",   title: "Sample: College Workshop",            date: "[Date]", text: "Describe a real workshop you attended and what you learned." },
  { type: "Seminar",    title: "Sample: Technical Seminar",           date: "[Date]", text: "Add the topic, speaker and one takeaway." },
  { type: "Hackathon",  title: "Sample: Hackathon / Coding Bootcamp", date: "[Date]", text: "Add your team, the problem and what you built." },
  { type: "Tech Fest",  title: "Sample: Tech Fest Participation",     date: "[Date]", text: "Mention events you joined." },
  { type: "Volunteering", title: "Sample: Volunteering / Peer Learning", date: "[Date]", text: "Describe how you helped others learn or organise." }
];

/* ---- TYPING ANIMATION WORDS ---- */
const typingWords = ["programming", "problem-solving", "web development", "building projects", "learning every day"];

/* =====================================================
   PART 2: HELPER FUNCTIONS
   ===================================================== */

// Shortcuts for finding elements
const $  = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// Make text safe before putting it into HTML (stops accidental HTML injection)
function safe(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// Small popup message
let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

// Only allow normal web links (blocks things like javascript:)
function isWebLink(url) {
  return /^https?:\/\//i.test(url);
}

/* =====================================================
   PART 3: BUILD THE SECTIONS FROM THE DATA
   ===================================================== */

/* ---------- SKILLS (editable, saved in the browser) ---------- */
let skills = loadSkills();

function loadSkills() {
  try {
    const saved = localStorage.getItem("portfolioSkills");
    if (saved) return JSON.parse(saved);
  } catch (e) { /* storage may be blocked - ignore */ }
  return defaultSkills.map((s) => ({ ...s }));
}

function saveSkills() {
  try { localStorage.setItem("portfolioSkills", JSON.stringify(skills)); } catch (e) {}
}

function renderSkills() {
  const container = $("#skillsContainer");
  container.innerHTML = "";

  skillCategories.forEach((category) => {
    const group = document.createElement("div");
    group.className = "skill-category reveal visible";
    group.innerHTML = `<h3>${safe(category)}</h3><div class="skill-list"></div>`;
    const list = group.querySelector(".skill-list");

    // Show only skills that belong to this category
    const inCategory = skills.map((s, index) => ({ s, index })).filter((x) => x.s.category === category);

    if (inCategory.length === 0) {
      list.innerHTML = `<p class="empty-note">No skills here yet. Add one below!</p>`;
    }

    inCategory.forEach(({ s, index }) => {
      const card = document.createElement("div");
      card.className = "card skill-card";
      card.innerHTML = `
        <div class="skill-top">
          <span class="skill-name">${safe(s.name)}</span>
          <button class="skill-remove" data-index="${index}" aria-label="Remove ${safe(s.name)}" title="Remove">✕</button>
        </div>
        <div class="skill-bar" aria-hidden="true"><div class="skill-fill" style="width:${s.level}%"></div></div>
        <label class="skill-level">
          <input type="range" min="5" max="100" value="${s.level}" data-index="${index}" aria-label="${safe(s.name)} level" />
          <span>${s.level}%</span>
        </label>`;
      list.appendChild(card);
    });

    container.appendChild(group);
  });
}

function setupSkillEvents() {
  // Fill the category drop-down in the "Add a skill" form
  $("#newSkillCategory").innerHTML = skillCategories.map((c) => `<option>${safe(c)}</option>`).join("");

  // Live number next to the slider
  $("#newSkillLevel").addEventListener("input", (e) => { $("#newSkillLevelOut").textContent = e.target.value; });

  // Remove button + level slider (event delegation: one listener for all cards)
  $("#skillsContainer").addEventListener("click", (e) => {
    const btn = e.target.closest(".skill-remove");
    if (!btn) return;
    skills.splice(Number(btn.dataset.index), 1);
    saveSkills();
    renderSkills();
  });

  $("#skillsContainer").addEventListener("input", (e) => {
    if (e.target.type !== "range") return;
    const skill = skills[Number(e.target.dataset.index)];
    skill.level = Number(e.target.value);
    const card = e.target.closest(".skill-card");
    card.querySelector(".skill-fill").style.width = skill.level + "%";
    card.querySelector(".skill-level span").textContent = skill.level + "%";
    saveSkills();
  });

  // Add a new skill
  $("#addSkillForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#newSkillName").value.trim();
    if (!name) return;
    skills.push({ name, category: $("#newSkillCategory").value, level: Number($("#newSkillLevel").value) });
    saveSkills();
    renderSkills();
    e.target.reset();
    $("#newSkillLevelOut").textContent = "30";
    showToast("Skill added!");
  });

  // Reset to defaults
  $("#resetSkills").addEventListener("click", () => {
    skills = defaultSkills.map((s) => ({ ...s }));
    saveSkills();
    renderSkills();
    showToast("Skills reset to default.");
  });
}

/* ---------- ACHIEVEMENTS (with category filter) ---------- */
function renderAchievements() {
  const grid = $("#achievementGrid");
  grid.innerHTML = achievements.map((a) => `
    <article class="card achievement-card reveal" data-category="${safe(a.category)}">
      <div class="proof-image">
        ${a.sample ? '<div class="sample-ribbon">SAMPLE</div>' : ""}
        <span aria-hidden="true">${a.icon}</span>
        <small>${a.proof ? "" : "Proof image placeholder"}</small>
      </div>
      <div class="achievement-body">
        <div class="achievement-meta"><span class="tag">${safe(a.category)}</span><span>${safe(a.date)}</span></div>
        <h3>${safe(a.title)}</h3>
        <p>${safe(a.description)}</p>
        <button class="btn btn-small" data-link="${safe(a.link)}">View Details ↗</button>
      </div>
    </article>`).join("");

  // Filter buttons: "All" + each unique category
  const categories = ["All", ...new Set(achievements.map((a) => a.category))];
  const bar = $("#achievementFilters");
  bar.innerHTML = categories.map((c, i) => `<button class="filter-btn ${i === 0 ? "active" : ""}" data-filter="${safe(c)}">${safe(c)}</button>`).join("");

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    $$(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const wanted = btn.dataset.filter;
    $$(".achievement-card").forEach((card) => {
      card.classList.toggle("hidden", wanted !== "All" && card.dataset.category !== wanted);
    });
  });

  // Button action: open link if there is a real one, otherwise explain
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-link]");
    if (!btn) return;
    const link = btn.dataset.link;
    if (isWebLink(link)) window.open(link, "_blank", "noopener");
    else showToast("Add your proof link in js/script.js to enable this button.");
  });
}

/* ---------- PROJECTS (click to expand) ---------- */
function renderProjects() {
  const grid = $("#projectGrid");
  grid.innerHTML = projects.map((p, i) => `
    <article class="card project-card reveal" tabindex="0" aria-expanded="false">
      <div class="project-preview" aria-hidden="true">${p.icon}</div>
      <div class="project-body">
        <h3>${safe(p.title)}</h3>
        <p class="project-desc">${safe(p.description)}</p>
        <ul class="tech-list">${p.tech.map((t) => `<li>${safe(t)}</li>`).join("")}</ul>
        <div class="card-buttons">
          <button class="btn btn-small" data-link="${safe(p.github)}" data-what="GitHub link">GitHub</button>
          <button class="btn btn-small" data-link="${safe(p.demo)}" data-what="live demo link">Live Demo</button>
        </div>
      </div>
    </article>`).join("");

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-link]");
    if (btn) {                       // clicked a button
      e.stopPropagation();
      if (isWebLink(btn.dataset.link)) window.open(btn.dataset.link, "_blank", "noopener");
      else showToast("Add your " + btn.dataset.what + " for this project in js/script.js.");
      return;
    }
    const card = e.target.closest(".project-card");
    if (card) toggleProject(card);   // clicked the card
  });

  grid.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("project-card")) {
      e.preventDefault();
      toggleProject(e.target);
    }
  });
}

function toggleProject(card) {
  const open = card.classList.toggle("expanded");
  card.setAttribute("aria-expanded", open);
}

/* ---------- CERTIFICATES (preview popup) ---------- */
function renderCertificates() {
  const grid = $("#certGrid");
  grid.innerHTML = certificates.map((c, i) => `
    <article class="card cert-card reveal">
      <div class="cert-icon" aria-hidden="true">${c.icon}</div>
      <h3>${safe(c.title)}</h3>
      <p><strong>${safe(c.org)}</strong></p>
      <p>${safe(c.date)}</p>
      <button class="btn btn-small" data-cert="${i}">View Certificate</button>
    </article>`).join("");

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cert]");
    if (btn) openCertModal(certificates[Number(btn.dataset.cert)], btn);
  });
}

let lastFocused = null;
function openCertModal(cert, triggerButton) {
  lastFocused = triggerButton;
  $("#modalTitle").textContent = cert.title;
  $("#modalImage").textContent = "Certificate image placeholder";
  $("#modalMeta").textContent = cert.org + " · " + cert.date;
  const modal = $("#certModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  $("#modalClose").focus();
}
function closeCertModal() {
  const modal = $("#certModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (lastFocused) lastFocused.focus();
}

/* ---------- ACTIVITIES TIMELINE ---------- */
function renderActivities() {
  $("#activityTimeline").innerHTML = activities.map((a) => `
    <div class="timeline-item reveal">
      <div class="timeline-dot"></div>
      <div class="card">
        <span class="tag">${safe(a.type)}</span>
        <h3>${safe(a.title)}</h3>
        <p><em>${safe(a.date)}</em></p>
        <p>${safe(a.text)}</p>
      </div>
    </div>`).join("");
}

/* =====================================================
   PART 4: INTERACTIVE FEATURES
   ===================================================== */

/* ---------- Hamburger menu ---------- */
function setupMenu() {
  const burger = $("#hamburger");
  const links = $("#navLinks");

  burger.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
  });

  // Close the menu after clicking a link (on phones)
  links.addEventListener("click", (e) => {
    if (e.target.classList.contains("nav-link")) {
      links.classList.remove("open");
      burger.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    }
  });
}

/* ---------- Active nav link (highlights the section on screen) ---------- */
function setupActiveNav() {
  const sections = $$("main section[id]");
  const navLinks = $$(".nav-link");

  function update() {
    // A section is "current" when its top has passed 40% of the screen height
    let current = sections[0].id;
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) current = section.id;
    });
    navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === "#" + current));
  }
  window.addEventListener("scroll", update, { passive: true });
  update();
}

/* ---------- Scroll reveal ---------- */
function setupReveal() {
  const items = $$(".reveal:not(.visible)");
  // Fallback for very old browsers
  if (!("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("visible")); return; }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);   // animate only once
      }
    });
  }, { threshold: 0.12 });

  items.forEach((el) => observer.observe(el));
}

/* ---------- Typing animation ---------- */
function setupTyping() {
  const target = $("#typedText");
  let wordIndex = 0, charIndex = 0, deleting = false;

  function tick() {
    const word = typingWords[wordIndex];
    charIndex += deleting ? -1 : 1;
    target.textContent = word.substring(0, charIndex);

    let delay = deleting ? 50 : 100;
    if (!deleting && charIndex === word.length) { deleting = true; delay = 1400; }     // pause at end of word
    else if (deleting && charIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % typingWords.length; delay = 400; }
    setTimeout(tick, delay);
  }
  tick();
}

/* ---------- Dark / light theme (remembered) ---------- */
function setupTheme() {
  const button = $("#themeToggle");
  const root = document.documentElement;

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    button.textContent = theme === "dark" ? "🌙" : "☀️";
  }

  let saved = "dark";
  try { saved = localStorage.getItem("portfolioTheme") || "dark"; } catch (e) {}
  apply(saved);

  button.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    apply(next);
    try { localStorage.setItem("portfolioTheme", next); } catch (e) {}
  });
}

/* ---------- Back to top ---------- */
function setupBackToTop() {
  const button = $("#backToTop");
  window.addEventListener("scroll", () => button.classList.toggle("show", window.scrollY > 500), { passive: true });
  button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---------- Certificate modal controls ---------- */
function setupModal() {
  $("#modalClose").addEventListener("click", closeCertModal);
  $("#certModal").addEventListener("click", (e) => { if (e.target.id === "certModal") closeCertModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCertModal(); });
}

/* ---------- Resume button: friendly message if the PDF is missing ---------- */
function setupResume() {
  const link = $('a[download]');
  link.addEventListener("click", (e) => {
    // Opened by double-clicking index.html? Browsers can't check files there,
    // so just let the normal download happen.
    if (location.protocol === "file:") return;
    e.preventDefault();
    // Check that assets/resume.pdf exists before downloading
    fetch(link.getAttribute("href"), { method: "HEAD" })
      .then((res) => {
        if (!res.ok) throw new Error("missing");
        const a = document.createElement("a");
        a.href = link.getAttribute("href");
        a.download = "Ashwanth_Mk_Resume.pdf";
        a.click();
      })
      .catch(() => showToast("Add your resume as assets/resume.pdf to enable this download."));
  });
}

/* ---------- Contact form validation ---------- */
function setupContactForm() {
  const form = $("#contactForm");
  const status = $("#formStatus");

  function setError(id, message) {
    $("#" + id + "Error").textContent = message;
    $("#" + id).classList.toggle("invalid", Boolean(message));
    return !message;
  }

  function validate() {
    const name = $("#name").value.trim();
    const email = $("#email").value.trim();
    const subject = $("#subject").value.trim();
    const message = $("#message").value.trim();

    // "&" combines results but still runs every check so all errors show
    let ok = true;
    ok = setError("name", name.length < 2 ? "Please enter your name (at least 2 letters)." : "") && ok;
    ok = setError("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Please enter a valid email address.") && ok;
    ok = setError("subject", subject.length < 3 ? "Please enter a subject." : "") && ok;
    ok = setError("message", message.length < 10 ? "Message should be at least 10 characters." : "") && ok;
    return ok ? { name, email, subject, message } : null;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.className = "form-status";
    const data = validate();
    if (!data) { status.textContent = "Please fix the highlighted fields."; return; }

    // There is no server, so we do NOT pretend the message was sent.
    // Instead we open the visitor's email app with the message filled in.
    const myEmail = $('.contact-info a[href^="mailto:"]').getAttribute("href").replace("mailto:", "");
    const body = `${data.message}\n\n- ${data.name} (${data.email})`;
    window.location.href = `mailto:${myEmail}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;

    status.classList.add("ok");
    status.textContent = "Form is valid! Your email app should open so you can press send.";
  });

  // Clear an error as soon as the user starts fixing the field
  ["name", "email", "subject", "message"].forEach((id) => {
    $("#" + id).addEventListener("input", () => setError(id, ""));
  });
}

/* =====================================================
   PART 5: START EVERYTHING WHEN THE PAGE LOADS
   ===================================================== */
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();

  // If images/profile.jpg is missing, hide the broken image so the placeholder shows
  $(".profile-img").addEventListener("error", (e) => { e.target.style.display = "none"; });

  // Build content first...
  renderSkills();
  setupSkillEvents();
  renderAchievements();
  renderProjects();
  renderCertificates();
  renderActivities();

  // ...then switch on the features (reveal must come after content exists)
  setupMenu();
  setupActiveNav();
  setupTheme();
  setupBackToTop();
  setupModal();
  setupResume();
  setupContactForm();
  setupTyping();
  setupReveal();
});
