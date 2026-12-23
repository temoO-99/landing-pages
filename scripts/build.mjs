// Builds every site as static files and collects them in dist/, one folder per site.
import { execSync } from "node:child_process";
import { cpSync, mkdirSync, readdirSync, rmSync } from "node:fs";

const only = process.argv.slice(2);
const sites = readdirSync("sites").filter((s) => !only.length || only.includes(s));

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");
for (const site of sites) {
  console.log(`\n${site}`);
  execSync("npx next build", { cwd: `sites/${site}`, stdio: "inherit", env: { ...process.env, BASE_PATH: `/${site}` } });
  cpSync(`sites/${site}/out`, `dist/${site}`, { recursive: true });
}
cpSync("gallery", "dist", { recursive: true });
cpSync("docs", "dist/img", { recursive: true });
