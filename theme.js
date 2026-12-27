(() => {
  const root = document.documentElement;
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const button = document.getElementById("theme-toggle");
  const key = "b3yond-theme";
  const getStored = () => { try { return localStorage.getItem(key); } catch { return null; } };
  const preferred = getStored();
  if (preferred === "light" || preferred === "dark") root.dataset.theme = preferred;
  const current = () => root.dataset.theme || (media.matches ? "dark" : "light");
  const sync = () => {
    const next = current() === "dark" ? "light" : "dark";
    const label = "Switch to " + next + " mode";
    button.setAttribute("aria-label", label);
    button.title = label;
    let override = document.getElementById("theme-favicon");
    if (!override) {
      override = document.createElement("link");
      override.id = "theme-favicon";
      override.rel = "icon";
      override.type = "image/svg+xml";
      document.head.appendChild(override);
    }
    override.href = current() === "dark" ? "favicon-dark.svg" : "favicon.svg";
    const color = current() === "dark" ? "#0B1729" : "#FAF7F0";
    document.querySelectorAll('meta[name="theme-color"]').forEach(meta => { meta.content = color; });
  };
  button.hidden = false;
  sync();
  button.addEventListener("click", () => {
    root.dataset.theme = current() === "dark" ? "light" : "dark";
    try { localStorage.setItem(key, root.dataset.theme); } catch {}
    sync();
  });
  media.addEventListener("change", sync);
})();
