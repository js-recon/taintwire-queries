// Which taintwire the pack runs on, from taintwire.yml.
//   node scripts/taintwire.mjs          check: print the config and the installed engine; fail if package.json's
//                                       devDependency doesn't match `version`
//   node scripts/taintwire.mjs --setup  (CI) after npm install: with dev: true, clone js-recon/taintwire at `branch`
//                                       next to this repo, build it and link it as node_modules/@js-recon/taintwire;
//                                       with dev: false, require the installed release to be `version`
import { readFileSync, existsSync, rmSync, symlinkSync, lstatSync, realpathSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
// taintwire.yml is flat "key: value" lines with # comments; no YAML library needed for that.
const cfg = Object.fromEntries(
    readFileSync(join(root, "taintwire.yml"), "utf-8").split("\n")
        .map((l) => l.replace(/#.*$/, "").trim()).filter(Boolean)
        .map((l) => { const [k, ...v] = l.split(":"); return [k.trim(), v.join(":").trim().replace(/^["']|["']$/g, "")]; })
);
const dev = cfg.dev === "true";
if (!cfg.version || !["true", "false"].includes(cfg.dev ?? "") || (dev && !cfg.branch))
    throw new Error("taintwire.yml: needs version, dev: true|false, and branch when dev is true");
const pinned = JSON.parse(readFileSync(join(root, "package.json"), "utf-8")).devDependencies?.["@js-recon/taintwire"];
if (pinned !== cfg.version) throw new Error(`taintwire.yml version ${cfg.version} != package.json devDependency ${pinned}`);

const mod = join(root, "node_modules/@js-recon/taintwire");
const installed = () => existsSync(join(mod, "package.json")) ? JSON.parse(readFileSync(join(mod, "package.json"), "utf-8")).version : "none";
const linked = () => existsSync(mod) && lstatSync(mod).isSymbolicLink();

if (process.argv.includes("--setup")) {
    if (dev) {
        const dir = join(root, "..", "taintwire");
        if (existsSync(dir)) throw new Error(`${dir} exists; --setup only clones into a clean checkout (CI)`);
        const run = (cmd, args, cwd = root) => execFileSync(cmd, args, { cwd, stdio: "inherit" });
        run("git", ["clone", "--depth", "1", "--branch", cfg.branch, "https://github.com/js-recon/taintwire.git", dir]);
        run("npm", ["ci", "--no-audit", "--no-fund"], dir);
        run("npm", ["run", "build"], dir);
        rmSync(mod, { recursive: true, force: true });
        symlinkSync(dir, mod, "dir");
    } else if (installed() !== cfg.version) {
        throw new Error(`installed @js-recon/taintwire ${installed()} != taintwire.yml version ${cfg.version}`);
    }
}
const sha = (() => { try { return execFileSync("git", ["-C", realpathSync(mod), "rev-parse", "--short", "HEAD"], { stdio: ["ignore", "pipe", "ignore"] }).toString().trim(); } catch { return ""; } })();
console.log(`taintwire.yml: version ${cfg.version}, dev ${dev}${dev ? ` (branch ${cfg.branch})` : ""}`);
console.log(`engine in use: ${installed()}${linked() ? ` linked from ${realpathSync(mod)}${sha ? ` @ ${sha}` : ""}` : " (npm release)"}`);
if (dev && !linked()) console.log("note: dev is true but the engine is the npm release; rules that need unreleased features will fail");
