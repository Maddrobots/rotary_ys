// Runs the site and the local editor backend together.
import { spawn } from "node:child_process";

const run = (command, args) => spawn(command, args, { stdio: "inherit", shell: process.platform === "win32" });
const children = [run("decap-server", []), run("astro", ["dev"])];

const stop = (code = 0) => {
  for (const child of children) child.kill();
  process.exit(code);
};
for (const child of children) child.on("exit", (code) => stop(code ?? 0));
process.on("SIGINT", () => stop(0));
process.on("SIGTERM", () => stop(0));
