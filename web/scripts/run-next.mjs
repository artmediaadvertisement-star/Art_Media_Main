import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const projectRoot = path.resolve(import.meta.dirname, "..");
const args = process.argv.slice(2);
const command = args[0] ?? "dev";

const env = { ...process.env };
let useWebpack = false;

if (process.platform === "win32") {
  const nativeSwcPath = path.join(
    projectRoot,
    "node_modules",
    "@next",
    "swc-win32-x64-msvc",
    "next-swc.win32-x64-msvc.node"
  );
  const wasmSwcDir = path.join(
    projectRoot,
    "node_modules",
    "@next",
    "swc-wasm-nodejs"
  );

  let nativeWorks = false;
  if (fs.existsSync(nativeSwcPath)) {
    try {
      require(nativeSwcPath);
      nativeWorks = true;
    } catch {
      nativeWorks = false;
    }
  }

  if (!nativeWorks && fs.existsSync(wasmSwcDir)) {
    env.NEXT_TEST_WASM_DIR = wasmSwcDir;
    if ((command === "dev" || command === "build") && !args.includes("--webpack")) {
      useWebpack = true;
    }
  }
}

const nextBin = path.join(projectRoot, "node_modules", "next", "dist", "bin", "next");
const finalArgs = useWebpack ? [nextBin, ...args, "--webpack"] : [nextBin, ...args];

const child = spawn(process.execPath, finalArgs, {
  cwd: projectRoot,
  env,
  stdio: "inherit",
});

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
