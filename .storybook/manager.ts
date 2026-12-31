import {addons} from "storybook/manager-api";
import {create} from "storybook/theming/create";
import {links} from "../src/data/links";


const logo = `
    <svg width="28" height="28" viewBox="0 0 128 128" fill="none" aria-hidden="true">
        <circle cx="64" cy="64" r="64" fill="#fff"/>
        <g stroke="#0c1427" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22.5 78A44 44 0 1 1 67 108c-12 0-17-7-17-17V51"/>
            <circle cx="65" cy="51" r="15"/>
            <path d="M50 82h16"/>
        </g>
    </svg>
`;

addons.setConfig({
    theme: create({
        base: "dark",
        brandTitle: `<span style="display: flex; align-items: center; gap: 10px">${logo} Peggir Pass</span>`,
        brandUrl: links.website.home,
        brandTarget: "_self",
    }),
    layoutCustomisations: {
        showPanel: () => false, // The stories have no controls
    },
});
