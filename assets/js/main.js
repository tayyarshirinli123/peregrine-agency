// 1. Contact links: <a data-contact="phone|whatsapp|email"> gets its href from config.js
const digits = (s) => s.replace(/\D/g, "");
const contactLinks = {
  phone: `tel:+${digits(CONFIG.phone)}`,
  whatsapp: `https://wa.me/${digits(CONFIG.whatsapp)}`,
  email: `mailto:${CONFIG.email}`,
};
document.querySelectorAll("[data-contact]").forEach((a) => {
  a.href = contactLinks[a.dataset.contact];
  if ("show" in a.dataset) a.textContent = CONFIG[a.dataset.contact];
});

// 2. Mobile menu and services dropdown
const nav = document.querySelector(".menu");
const toggle = document.querySelector(".burger");
const drop = document.querySelector(".dd");
const dropButton = drop.querySelector("button");
const setMenu = (open) => {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
};
const setDrop = (open) => {
  drop.classList.toggle("open", open);
  dropButton.setAttribute("aria-expanded", open);
};
toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
dropButton.addEventListener("click", () => setDrop(!drop.classList.contains("open")));
nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) { setMenu(false); setDrop(false); }
});
document.addEventListener("click", (e) => { if (!drop.contains(e.target)) setDrop(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { setMenu(false); setDrop(false); }
});

// 3. Technology marquee: duplicate the list once so the loop is seamless
document.querySelectorAll(".marquee-view").forEach((track) => {
  const copy = track.firstElementChild.cloneNode(true);
  copy.setAttribute("aria-hidden", "true");
  track.append(copy);
});

// 4. Service tabs above the four stage cards (homepage)
const tabs = [...document.querySelectorAll('[role="tab"]')];
const selectTab = (tab) => {
  tabs.forEach((t) => {
    const active = t === tab;
    t.setAttribute("aria-selected", active);
    t.tabIndex = active ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).classList.toggle("active", active);
  });
};
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length];
    selectTab(next);
    next.focus();
  });
});

// 5. Forms: show the chosen file name. Sending is not connected yet.
document.querySelectorAll('input[type="file"]').forEach((input) => {
  const label = input.nextElementSibling;
  const text = label.textContent;
  input.addEventListener("change", () => { label.textContent = input.files[0]?.name || text; });
});
document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    // TODO: send new FormData(form) to the chosen service
  });
});
