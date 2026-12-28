import {readFileSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import type {Plugin} from 'vite';

type WithVersion = {
    version: string,
};

/**
 * Vite plugin to dynamically set the version in `manifest.json` based on
 * `package.json`. This way we only have to define the current version in
 * `package.json`.
 */
export function viteManifestVersion(): Plugin {
    let outDir: string;

    return {
        name: 'manifest-version',
        apply: 'build',

        configResolved(config) {
            outDir = resolve(config.root, config.build.outDir);
        },

        closeBundle() {
            const packageUrl = new URL('../package.json', import.meta.url);
            const packageRaw: string = readFileSync(packageUrl, 'utf8');
            const {version: appVersion} = JSON.parse(packageRaw) as WithVersion;

            const manifestPath: string = resolve(outDir, 'manifest.json');
            const manifestRaw: string = readFileSync(manifestPath, 'utf8');
            const manifest = JSON.parse(manifestRaw) as WithVersion;
            manifest.version = appVersion;

            writeFileSync(
                manifestPath,
                `${JSON.stringify(manifest, null, 2)}\n`
            );
        }
    };
}
