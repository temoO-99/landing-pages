import { execSync } from "node:child_process";
import { readdirSync } from "node:fs";

for (const site of readdirSync("sites")) {
  console.log(site);
  execSync("npx tsc --noEmit -p .", { cwd: `sites/${site}`, stdio: "inherit" });
}
