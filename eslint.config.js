// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";
import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
    {
        ignores: ["dist/**", "release/**", "node_modules/**"]
    },
    {
        files: ["**/*.{js,jsx,ts,tsx}"],
        languageOptions: {
            globals: globals.browser
        },
        extends: [
            js.configs.recommended,
            ...tseslint.configs.recommended
        ]
    },
    {
        files: ["scripts/**/*.{js,mjs,cjs}"],
        languageOptions: {
            globals: globals.node
        }
    },
    storybook.configs["flat/recommended"]
);
