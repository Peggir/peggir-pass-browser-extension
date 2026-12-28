import {execFileSync} from "node:child_process";
import {mkdirSync, readFileSync} from "node:fs";

const packageJson = JSON.parse(
    readFileSync(
        new URL("../package.json", import.meta.url),
        "utf8"
    )
);

const version = packageJson.version;
const filename = `peggir-pass-chrome-extension-${version}.zip`;

mkdirSync("release", {recursive: true});

execFileSync(
    "zip",
    ["-qr", `../release/${filename}`, "."],
    {
        cwd: "dist",
        stdio: "inherit"
    }
);

console.log(`Created release/${filename}`);