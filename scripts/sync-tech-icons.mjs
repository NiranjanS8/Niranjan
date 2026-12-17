import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";

const require = createRequire(import.meta.url);
const icons = require("tech-stack-icons/icons.json");
const { version } = require("tech-stack-icons/package.json");
const names = [
  "java", "python", "js", "langchain", "langgraph", "langsmith",
  "fastapi", "spring", "hibernate", "mysql", "postgresql", "redis",
  "neo4j", "aws", "docker", "git", "postman", "pytest",
];
const destination = new URL("../public/icons/tech-stack/", import.meta.url);
await mkdir(destination, { recursive: true });
for (const name of names) {
  for (const variant of ["light", "dark"]) {
    const svg = icons[name]?.svg[variant];
    if (!svg?.startsWith("<svg")) throw new Error(`Missing ${name}/${variant}`);
    await writeFile(new URL(`${name}${variant === "dark" ? "-dark" : ""}.svg`, destination), svg);
  }
}
await writeFile(new URL("SOURCE.txt", destination),
  `Tech Stack Icons ${version}\nhttps://www.tech-stack-icons.com/\nMIT license — Eugenio Ciccale\nGenerated with npm run sync-tech-icons.\n`);
console.log(`Exported ${names.length} technology icons in light and dark variants.`);
