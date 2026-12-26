/* StoryTime Studio — website behaviour */

/* =====================================================================
   RELEASE SETTINGS — update these when you publish a new version.
   To serve the download from a GitHub Release instead of this repo, set
   downloadUrl to e.g.
   "https://github.com/<user>/<repo>/releases/latest/download/StoryTimeStudio.exe"
   ===================================================================== */
const RELEASE = {
  version: "1.0.0",
  size: "60 MB",
  downloadUrl: "downloads/StoryTimeStudio.exe",
  sha256: "AF8862701D382A94A7754BFCDB9436F4EFBC97ECED9CBD2139A0330B2E8C3758",
};

(() => {
  // release details everywhere they appear
  document.querySelectorAll("[data-download]").forEach((a) => { a.href = RELEASE.downloadUrl; });
  document.querySelectorAll("[data-version]").forEach((el) => { el.textContent = RELEASE.version; });
  document.querySelectorAll("[data-size]").forEach((el) => { el.textContent = RELEASE.size; });
  document.querySelectorAll("[data-sha]").forEach((el) => { el.textContent = RELEASE.sha256; });
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // copy checksum
  document.querySelectorAll("[data-copy-sha]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(RELEASE.sha256);
        btn.textContent = "Copied";
        setTimeout(() => (btn.textContent = "Copy"), 1600);
      } catch { /* clipboard blocked */ }
    });
  });

  // nav: border on scroll + mobile menu
  const nav = document.querySelector(".nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  // scroll reveal (staggered within groups)
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const siblings = [...e.target.parentElement.children].filter((c) => c.classList.contains("reveal"));
        const i = Math.max(0, siblings.indexOf(e.target));
        e.target.style.transitionDelay = `${Math.min(i, 8) * 70}ms`;
        e.target.classList.add("in");
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }

  // spotlight that follows the cursor on feature cards
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  // screenshot lightbox
  const lb = document.getElementById("lightbox");
  const lbImg = lb.querySelector("img");
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; };
  document.querySelectorAll("[data-zoom]").forEach((img) => {
    img.addEventListener("click", () => {
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      lb.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });
  lb.addEventListener("click", close);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) close(); });
})();
