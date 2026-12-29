import {defineConfig} from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import {resolve} from "node:path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Chrome loads content.js as one classic script, which cannot import other
 * files. A separate build puts all its code in that single file.
 */
export default defineConfig({
    plugins: [
        tsconfigPaths(),
        react(),
        tailwindcss(),
    ],
    publicDir: false,
    build: {
        emptyOutDir: false,
        rollupOptions: {
            input: resolve(import.meta.dirname, "src/content.ts"),
            output: {
                format: "iife",
                entryFileNames: "content.js",
            },
        },
    },
});