/**
 * theme.js — Modern Web Guidance Dark Mode Toggle
 * Synchronizes <meta name="color-scheme">, localStorage, and cross-tab storage events.
 * Removes stored override when returning to the system preference.
 */

const STORAGE_KEY = 'color-scheme';

function getSystemScheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredScheme() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'dark' || val === 'light' ? val : null;
  } catch {
    return null;
  }
}

export function getEffectiveScheme() {
  return getStoredScheme() || getSystemScheme();
}

export function applyMetaScheme(stored) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.content = stored || 'light dark';
  }
}

export function toggleColorScheme() {
  const current = getEffectiveScheme();
  const target = current === 'dark' ? 'light' : 'dark';
  const system = getSystemScheme();

  try {
    if (target === system) {
      localStorage.removeItem(STORAGE_KEY);
      applyMetaScheme(null);
    } else {
      localStorage.setItem(STORAGE_KEY, target);
      applyMetaScheme(target);
    }
  } catch {
    applyMetaScheme(target);
  }
  return target;
}

export function initThemeSync() {
  applyMetaScheme(getStoredScheme());
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) {
      applyMetaScheme(getStoredScheme());
    }
  });
}
