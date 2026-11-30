/** Плавный переход к разделу с учётом фиксированной шапки (scroll-margin-top у секций). */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  if (window.location.hash !== `#${id}`) {
    history.pushState(null, "", `#${id}`);
  }
}
