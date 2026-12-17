(() => {
  const config = window.AXE_CONFIG || {};
  const botName = (config.botUsername || "").trim().replace(/^@/, "");
  const botUrl = /^[a-zA-Z0-9_]{5,32}$/.test(botName)
    ? `https://t.me/${botName}`
    : "https://t.me/";

  document.querySelectorAll(".bot-link").forEach(link => {
    link.href = botUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    if (!botName) link.title = "Укажите username бота в файле config.js";
  });

  // Custom icons: add image paths in config.js under AXE_CONFIG.icons.
  const icons = config.icons || {};
  document.querySelectorAll("[data-icon]").forEach(node => {
    const path = icons[node.dataset.icon];
    if (!path) return;
    const img = document.createElement("img");
    img.className = "user-icon-image";
    img.src = path;
    img.alt = "";
    img.setAttribute("aria-hidden", "true");
    node.replaceChildren(img);
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "×" : "☰";
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    }));
  }
})();
