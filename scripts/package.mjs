import {execFileSync} from "node:child_process";
import {mkdirSync, readFileSync, rmSync} from "node:fs";

const packageJson = JSON.parse(
    readFileSync(
        new URL("../package.json", import.meta.url),
        "utf8"
    )
);

const version = packageJson.version;
const filename = `peggir-pass-chrome-extension-v${version}.zip`;

mkdirSync("release", {recursive: true});

/* Otherwise `zip` adds the new files to the existing zip, and keeps old ones. */
rmSync(`release/${filename}`, {force: true});

execFileSync(
    "zip",
    ["-qrD", `../release/${filename}`, ".", "-x", "*.DS_Store"],
    {
        cwd: "dist",
        stdio: "inherit"
    }
);

console.log(`Created release/${filename}`);