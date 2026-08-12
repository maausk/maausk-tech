(() => {
  // Year
  const y = document.getElementById("y");
  if (y) y.textContent = new Date().getFullYear();

  // Theme toggle (persisted)
  const key = "dilosa_theme";
  const themeBtn = document.getElementById("themeBtn");

  function applyTheme(t) {
    if (!t) {
      document.documentElement.removeAttribute("data-theme");
      return;
    }
    document.documentElement.setAttribute("data-theme", t);
  }

  try {
    const saved = localStorage.getItem(key);
    applyTheme(saved || "");
  } catch (_) {
    // ignore if storage is blocked
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "light" ? "" : "light";
      applyTheme(next);
      try {
        localStorage.setItem(key, next);
      } catch (_) {
        // ignore
      }
    });
  }

  // Mobile drawer
  const drawer = document.getElementById("mobileDrawer");
  const menuBtn = document.getElementById("menuBtn");

  if (drawer && menuBtn) {
    function openDrawer() {
    drawer.hidden = false;                 // <-- clave
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    menuBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("no-scroll");

    const firstLink = drawer.querySelector(".drawer-nav a");
    if (firstLink) firstLink.focus();
    }

    function closeDrawer() {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
    drawer.hidden = true;                  // <-- clave
    menuBtn.focus();
    }


    menuBtn.addEventListener("click", () => {
      const isOpen = drawer.classList.contains("is-open");
      isOpen ? closeDrawer() : openDrawer();
    });

    drawer.addEventListener("click", (e) => {
      const t = e.target;
      if (t && t.dataset && t.dataset.close === "1") closeDrawer();
    });

    drawer.querySelectorAll(".drawer-nav a").forEach((a) => {
      a.addEventListener("click", () => closeDrawer());
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) closeDrawer();
    });
  }
})();
