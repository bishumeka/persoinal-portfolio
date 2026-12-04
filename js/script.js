"use strict";

const MOBILE_BREAKPOINT = "(max-width: 768px)";
const MENU_OPEN_CLASS = "nav__links--open";
const THEME_KEY = "theme";
const COPY_STATUS_DURATION = 3000;

function getPortfolioEmail() {
  const link = document.querySelector("#email-link");
  const href = link ? link.getAttribute("href") || "" : "";
  return href.replace(/^mailto:/i, "").split("?")[0];
}

function openMailto(url) {
  window.location.href = url;
}

function initNavigation() {
  const menu = document.querySelector("#nav-menu");
  const toggle = document.querySelector(".nav__toggle");
  if (!menu || !toggle) return;

  const mobileQuery = window.matchMedia(MOBILE_BREAKPOINT);

  function isOpen() {
    return menu.classList.contains(MENU_OPEN_CLASS);
  }

  function setMenu(open) {
    menu.classList.toggle(MENU_OPEN_CLASS, open);
    toggle.setAttribute("aria-expanded", String(open));
  }

  toggle.addEventListener("click", () => setMenu(!isOpen()));

  const nav = menu.closest("nav") || menu;

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setMenu(false);
      toggle.focus();
    }
  });

  mobileQuery.addEventListener("change", (event) => {
    if (!event.matches) setMenu(false);
  });
}

function initTheme() {
  const root = document.documentElement;
  const button = document.querySelector("#theme-toggle");
  const systemQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function readSavedTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === "dark" || saved === "light" ? saved : null;
    } catch {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      return;
    }
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    if (button) button.setAttribute("aria-pressed", String(theme === "dark"));
  }

  applyTheme(readSavedTheme() || (systemQuery.matches ? "dark" : "light"));

  if (button) {
    button.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      saveTheme(next);
    });
  }

  systemQuery.addEventListener("change", (event) => {
    if (!readSavedTheme()) applyTheme(event.matches ? "dark" : "light");
  });
}

function initCopyEmail() {
  const button = document.querySelector("#copy-email");
  const status = document.querySelector("#copy-status");
  const email = getPortfolioEmail();
  if (!button || !email) return;

  let clearTimer;

  function showStatus(message) {
    if (!status) return;
    status.textContent = message;
    clearTimeout(clearTimer);
    clearTimer = setTimeout(() => (status.textContent = ""), COPY_STATUS_DURATION);
  }

  button.addEventListener("click", async () => {
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      showStatus(`Copying isn't supported in this browser. Email: ${email}`);
      return;
    }
    try {
      await navigator.clipboard.writeText(email);
      showStatus("Email address copied.");
    } catch {
      showStatus(`Couldn't copy automatically. Email: ${email}`);
    }
  });
}

function buildMailtoUrl(recipient, name, sender, message) {
  const subject = `Portfolio message from ${name}`;
  const body = `${message}\n\nFrom: ${name}\nReply to: ${sender}`.replace(/\r?\n/g, "\r\n");
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function initContactForm() {
  const form = document.querySelector("#contact-form");
  const recipient = getPortfolioEmail();
  if (!form || !recipient) return;

  const fields = Array.from(form.querySelectorAll("input[name], textarea[name]"));

  fields.forEach((field) => {
    field.addEventListener("input", () => field.setCustomValidity(""));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    fields.forEach((field) => {
      field.setCustomValidity(field.value.trim() ? "" : "Please fill out this field.");
    });
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const value = (key) => String(data.get(key) || "").trim();
    openMailto(buildMailtoUrl(recipient, value("name"), value("email"), value("message")));
  });
}

initNavigation();
initTheme();
initCopyEmail();
initContactForm();
