import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import {resolve} from "node:path";
import {viteManifestVersion} from "./scripts/vite-manifest-version";

export default defineConfig({
    plugins: [
        tsconfigPaths(),
        react(),
        tailwindcss(),
        viteManifestVersion(),
    ],
    base: "./",
    build: {
        rollupOptions: {
            input: {
                manager: resolve(import.meta.dirname, "index.html"),
                background: resolve(
                    import.meta.dirname,
                    "src/background.ts"
                )
            },
            output: {
                entryFileNames: (chunk) =>
                    chunk.name === "background"
                        ? "[name].js"
                        : "assets/[name]-[hash].js"
            },
        },
    },
    resolve: {
        alias: [
            {
                find: /^crypto$/,
                replacement: resolve(import.meta.dirname, "src/lib/nodeCrypto.ts"),
            },
        ],
    },
});
