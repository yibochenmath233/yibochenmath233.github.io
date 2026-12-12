// Theme and mobile author links; navigation itself is CSS-only.
const root = document.documentElement;

// Language changes are local and keep the current hash/section.
const languageItem = document.getElementById("language-toggle");
const languageButton = languageItem?.querySelector("button");
if (languageButton) {
  function setLanguage(language) {
    const chinese = language === "zh-CN";
    root.lang = chinese ? "zh-CN" : "en";
    languageButton.setAttribute("aria-label", chinese ? "Switch to English" : "Switch to Chinese / 切换至中文");
    document.getElementById("site-nav")?.setAttribute("aria-label", chinese ? "主导航" : "Main");
    document.getElementById("home")?.setAttribute("aria-label", chinese ? "首页" : "Home");
  }
  setLanguage(root.lang === "zh-CN" ? "zh-CN" : "en");
  languageButton.addEventListener("click", () => {
    const next = root.lang === "zh-CN" ? "en" : "zh-CN";
    setLanguage(next);
    try { localStorage.setItem("site-language", next); } catch {}
  });
  languageItem.hidden = false;
}
const themeIcon = document.getElementById("theme-icon");
const themeButton = document.getElementById("theme-toggle");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const getPreference = () => {
  try { return localStorage.getItem("theme"); } catch { return null; }
};
function setTheme(theme) {
  const dark = theme === "dark";
  if (dark) root.setAttribute("data-theme", "dark");
  else root.removeAttribute("data-theme");
  themeIcon?.classList.toggle("fa-moon", dark);
  themeIcon?.classList.toggle("fa-sun", !dark);
}
const saved = getPreference();
if (saved === "dark" || saved === "light") setTheme(saved);
else setTheme(systemTheme.matches ? "dark" : "light");
systemTheme.addEventListener("change", e => {
  if (!["light", "dark"].includes(getPreference())) setTheme(e.matches ? "dark" : "light");
});
themeButton?.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", next); } catch {}
  setTheme(next);
});
document.body.style.paddingBottom = "0";
document.body.style.marginBottom = "0";
const followButton = document.querySelector(".author__urls-wrapper button");
const links = document.querySelector(".author__urls");
followButton?.addEventListener("click", () => {
  if (!links) return;
  const opening = getComputedStyle(links).display === "none";
  links.style.display = opening ? "block" : "none";
  if (opening && links.animate) links.animate([{opacity: 0}, {opacity: 1}], {duration: 200});
  followButton.classList.toggle("open", opening);
  followButton.setAttribute("aria-expanded", String(opening));
});
window.matchMedia("(min-width: 925px)").addEventListener("change", () => {
  if (!links) return;
  links.style.removeProperty("display");
  followButton?.classList.remove("open");
  followButton?.setAttribute("aria-expanded", "false");
});
