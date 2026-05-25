const _listeners = {};

function _subscribe(key, fn) {
  if (!_listeners[key]) _listeners[key] = new Set();
  _listeners[key].add(fn);
  return () => _listeners[key].delete(fn);
}

function _emit(key, value) {
  (_listeners[key] || new Set()).forEach((fn) => fn(value));
}

const isBrowser = typeof window !== "undefined";

// ─── Language ────────────────────────────────────────────────
export function getLang() {
  if (!isBrowser) return "en";
  return localStorage.getItem("lang") || "en";
}

export function setLang(lang) {
  if (!isBrowser) return;
  localStorage.setItem("lang", lang);
  _emit("lang", lang);
}

export function subscribeLang(fn) {
  return _subscribe("lang", fn);
}

// ─── Theme ───────────────────────────────────────────────────
export function getTheme() {
  if (!isBrowser) return "dark";
  return localStorage.getItem("theme") || "dark";
}

export function setTheme(theme) {
  if (!isBrowser) return;
  localStorage.setItem("theme", theme);
  document.documentElement.setAttribute("data-theme", theme);
  _emit("theme", theme);
}

export function subscribeTheme(fn) {
  return _subscribe("theme", fn);
}
