import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useContent } from "../content";

// Lit le thème depuis l'attribut data-theme de <html> (posé avant rendu par /theme-init.js),
// sans décalage d'hydratation : instantané serveur = sombre, puis synchronisé côté client
// via un MutationObserver. Aucune duplication d'état, aucun setState dans un effet.
function subscribe(onChange) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const isLight = () => document.documentElement.dataset.theme === "light";

export default function ThemeToggle() {
  const t = useContent();
  const light = useSyncExternalStore(subscribe, isLight, () => false);

  const toggle = () => {
    const next = isLight() ? "dark" : "light";
    if (next === "light") document.documentElement.dataset.theme = "light";
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* stockage indisponible : le choix ne sera pas mémorisé, sans gravité. */
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "light" ? "#ffffff" : "#05070c");
  };

  const label = light ? t.ui.theme.toDark : t.ui.theme.toLight;

  return (
    <button
      type="button"
      onClick={toggle}
      title={label}
      aria-label={label}
      aria-pressed={light}
      className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-slate-300 transition-colors hover:border-white/25 hover:text-white"
    >
      {light ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
    </button>
  );
}
