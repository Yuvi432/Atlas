// Theme preference: "system" follows the OS; "light"/"dark" force it.
// The preference lives in localStorage; the resolved theme is written to
// <html data-theme>, which every colour token keys off.
export type ThemePreference = "system" | "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

// Runs in <head> before first paint so there's no flash of the wrong theme.
// Kept as a string because it must execute before React loads.
export const themeInitScript = `(function(){try{var p=localStorage.getItem("${THEME_STORAGE_KEY}");var d=p==="dark"||(p!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.dataset.theme=d?"dark":"light";}catch(e){}})();`;
