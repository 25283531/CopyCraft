/** True when the renderer runs inside the Electron shell. */
export function isDesktop(): boolean {
  return Boolean(window.desktop?.isElectron);
}

/**
 * True for Chromium engines (Chrome, Edge, Electron). Font metrics, canvas
 * exports and print output are the most consistent there; Safari and Firefox
 * can render worksheets slightly differently.
 */
export function isChromiumBrowser(): boolean {
  if (typeof navigator === 'undefined') return true;
  // Chromium is currently the only engine implementing UA Client Hints.
  if ('userAgentData' in navigator) return true;
  return 'chrome' in window;
}
