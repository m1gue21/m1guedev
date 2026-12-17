let countersInitialized = false;
let revealInitialized = false;
let navSpyInitialized = false;
let mobileMenuInitialized = false;

function animateCounter(el: HTMLElement) {
  const target = el.dataset.counter;
  if (!target || el.dataset.counted === "true") return;

  const match = target.match(/^([\d,]+)(\+?)$/);
  if (!match) {
    el.textContent = target;
    el.dataset.counted = "true";
    return;
  }

  const numeric = parseInt(match[1].replace(/,/g, ""), 10);
  const suffix = match[2] ?? "";
  const hasComma = match[1].includes(",");
  const duration = 1500;
  const start = performance.now();

  el.dataset.counted = "true";

  function format(n: number) {
    const rounded = Math.floor(n);
    return hasComma ? rounded.toLocaleString("en-US") + suffix : String(rounded) + suffix;
  }

  function tick(now: number) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = format(numeric * eased);
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  }

  requestAnimationFrame(tick);
}

function initCounters() {
  if (countersInitialized) return;
  countersInitialized = true;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll<HTMLElement>("[data-counter]").forEach((el) => observer.observe(el));
}

function initScrollReveal() {
  if (revealInitialized) return;
  revealInitialized = true;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((container) => {
    const children = container.querySelectorAll<HTMLElement>(":scope > .reveal-item");
    children.forEach((child, i) => {
      child.style.transitionDelay = `${i * 100}ms`;
      observer.observe(child);
    });
  });
}

function initNavSpy() {
  if (navSpyInitialized) return;
  navSpyInitialized = true;

  const sections = ["security", "labs", "about", "stack", "projects", "experience", "contact"];
  const navLinks = document.querySelectorAll<HTMLAnchorElement>(".nav-link");

  function update() {
    const scrollY = window.scrollY + 120;
    let current = "";

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollY) current = id;
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${current}`);
    });

    document.querySelectorAll<HTMLAnchorElement>(".mobile-nav-link").forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${current}`);
    });
  }

  window.addEventListener("scroll", update, { passive: true });
  update();
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function initMobileMenu() {
  if (mobileMenuInitialized) return;
  mobileMenuInitialized = true;

  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const backdrop = document.getElementById("mobile-menu-backdrop");
  const hamburger = document.getElementById("hamburger");

  function setMenuOpen(isOpen: boolean) {
    mobileMenu?.classList.toggle("is-open", isOpen);
    mobileMenu?.classList.toggle("translate-x-full", !isOpen);
    backdrop?.classList.toggle("hidden", !isOpen);
    backdrop?.classList.toggle("is-open", isOpen);
    menuToggle?.setAttribute("aria-expanded", String(isOpen));
    mobileMenu?.setAttribute("aria-hidden", String(!isOpen));
    backdrop?.setAttribute("aria-hidden", String(!isOpen));
    hamburger?.classList.toggle("open", isOpen);
    document.body.classList.toggle("overflow-hidden", isOpen);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  menuToggle?.addEventListener("click", () => {
    const isOpen = !mobileMenu?.classList.contains("is-open");
    setMenuOpen(isOpen);
  });

  backdrop?.addEventListener("click", closeMenu);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu?.classList.contains("is-open")) {
      closeMenu();
    }
  });

  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

export function initApp() {
  initCounters();
  initScrollReveal();
  initNavSpy();
  initSmoothScroll();
  initMobileMenu();
}

initApp();
document.addEventListener("astro:page-load", initApp);
