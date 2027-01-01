// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";
import js from "@eslint/js";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
    {
        ignores: [
            "dist/**",
            "release/**",
            "storybook-static/**",
            "node_modules/**"
        ]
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
    reactHooks.configs["recommended-latest"],
    storybook.configs["flat/recommended"]
);
