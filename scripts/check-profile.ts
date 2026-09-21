import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const root = resolve(import.meta.dir, "..");
const files = ["README.md", "README.fr.md", "cv/academic/README.md", "cv/academic/cv.md"];
const slug = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, "").replace(/ /g, "-");
let checked = 0;

for (const file of files) {
  const absolute = resolve(root, file);
  const source = readFileSync(absolute, "utf8");
  if (/telotia|[\u2013\u2014]/i.test(source)) throw new Error(`Unexpected removed text or dash in ${file}`);
  for (const match of source.matchAll(/\]\(([^)]+)\)/g)) {
    const target = match[1];
    if (/^[a-z][a-z\d+.-]*:/i.test(target)) continue;
    const [path, anchor] = target.split("#");
    const destination = path ? resolve(dirname(absolute), path) : absolute;
    if (!existsSync(destination)) throw new Error(`${file}: missing ${target}`);
    if (anchor && destination.endsWith(".md")) {
      const headings = [...readFileSync(destination, "utf8").matchAll(/^#{1,6} (.+)$/gm)].map(m => slug(m[1]));
      if (!headings.includes(anchor)) throw new Error(`${file}: missing anchor ${target}`);
    }
    checked++;
  }
}
const cv = readFileSync(resolve(root, "cv/academic/cv.md"), "utf8");
if ((cv.match(/\*\*Status:\*\*/g) ?? []).length !== 6) throw new Error("Expected six project status lines");
if (!cv.includes("https://github.com/Gavin-Qiao")) throw new Error("GitHub contact link is missing");
if (/Atlas is separate|Gauging-Psi is distinct|appear on page/i.test(cv)) throw new Error("Obsolete CV wording");
if (/\/Users\/|\/mnt\/|gmail-message|19ff64cf|19ffcee6/.test(cv)) throw new Error("Private source locator in public CV");
console.log(`Profile checks passed: ${checked} local links, six project statuses, and public CV boundaries.`);
