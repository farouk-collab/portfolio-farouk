// Vérifie la version de Node avant dev / build / lint / test, avec un message clair.
// Écrit en JavaScript volontairement simple pour s'exécuter même sur un Node très ancien.
import { readFileSync } from "node:fs";

const required = readFileSync(new URL("../.nvmrc", import.meta.url), "utf8").trim();
const [reqMajor] = required.split(".").map(Number);
const current = process.versions.node;
const [major, minor] = current.split(".").map(Number);

// Vite 8 et ESLint 9 exigent au minimum Node 20.19 ; le projet est développé et testé sur la version de .nvmrc.
const tooOld = major < 20 || (major === 20 && minor < 19);

if (tooOld) {
  console.error(
    [
      "",
      `  ✖ Node ${current} est trop ancien pour ce projet (minimum 20.19, recommandé ${required}).`,
      "",
      "    Correction :",
      `      nvm install ${required}`,
      `      nvm use ${required}`,
      "    puis relancez la commande dans un nouveau terminal.",
      "",
    ].join("\n"),
  );
  process.exit(1);
}

if (major !== reqMajor) {
  console.warn(`  ⚠ Node ${current} détecté ; le projet est validé sur Node ${required} (voir .nvmrc).`);
}
