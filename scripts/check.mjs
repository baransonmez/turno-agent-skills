// Checks the repository's contract: every agent denies everything first,
// has its skill and its command, and nothing but agents, skills and commands
// is shipped (no plugins, no opencode.json). Run: node scripts/check.mjs
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const problems = [];
const nameOk = (n) => /^[a-z0-9][a-z0-9_-]{0,63}$/.test(n);

const allowedTop = new Set(["agents", "skills", "commands", "scripts", ".github", "README.md", "LICENSE", "CHANGELOG.md", ".git", ".gitignore"]);
for (const entry of readdirSync(root)) {
  if (!allowedTop.has(entry)) problems.push(`unexpected file or folder at the top: ${entry}`);
}

const agents = readdirSync(join(root, "agents")).filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3));
for (const name of agents) {
  if (!nameOk(name)) problems.push(`${name}: agent names are lowercase letters, digits, - and _`);
  const text = readFileSync(join(root, "agents", `${name}.md`), "utf8");
  const front = text.split(/^---$/m)[1] || "";
  if (!/description:\s*\S/.test(front)) problems.push(`${name}: no description`);
  const first = front.match(/-\s*action:\s*"?([^"\n]+)"?\s*\n\s*resource:\s*"?([^"\n]+)"?\s*\n\s*effect:\s*(\w+)/);
  if (!first || first[1] !== "*" || first[2] !== "*" || first[3] !== "deny") {
    problems.push(`${name}: the first permission must deny every action on every resource`);
  }
  for (const secret of ["*.env", ".git/*", "*.netrc", "*.npmrc", "*.pem", "*.key"]) {
    if (!front.includes(`resource: "${secret}"`)) problems.push(`${name}: doesn't deny reading ${secret}`);
  }
  if (!existsSync(join(root, "skills", name, "SKILL.md"))) problems.push(`${name}: no skills/${name}/SKILL.md`);
  if (!existsSync(join(root, "commands", `${name}.md`))) problems.push(`${name}: no commands/${name}.md`);
  else if (!readFileSync(join(root, "commands", `${name}.md`), "utf8").includes(`agent: ${name}`)) problems.push(`${name}: its command doesn't run it`);
}
for (const dir of readdirSync(join(root, "skills"))) {
  if (!statSync(join(root, "skills", dir)).isDirectory()) continue;
  if (!agents.includes(dir)) problems.push(`skills/${dir}: no agent with that name`);
  const skill = readFileSync(join(root, "skills", dir, "SKILL.md"), "utf8");
  if (!new RegExp(`^name:\\s*${dir}\\s*$`, "m").test(skill)) problems.push(`skills/${dir}: SKILL.md's name must be ${dir}`);
}

if (problems.length) {
  console.error(problems.map((p) => `✗ ${p}`).join("\n"));
  process.exit(1);
}
console.log(`✓ ${agents.length} agents, each with its skill and command; every one denies first`);
