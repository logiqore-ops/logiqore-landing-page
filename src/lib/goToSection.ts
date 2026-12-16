/**
 * Scrolls to an in-page target and moves keyboard focus there, so the next Tab
 * continues from the destination instead of jumping back to the link.
 */
export function goToSection(href: string): boolean {
  const target = document.getElementById(href.slice(1));
  if (!target) return false;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });

  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });

  const url = href === "#top" ? window.location.pathname + window.location.search : href;
  window.history.pushState(null, "", url);
  return true;
}
