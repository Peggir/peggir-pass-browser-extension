/**
 * `generate-password` uses the `crypto` module of Node.js, which does not exist
 * in the browser. `vite.config.ts` replaces that module with this file.
 */
export const randomBytes = (size: number): Uint8Array =>
    crypto.getRandomValues(new Uint8Array(size));