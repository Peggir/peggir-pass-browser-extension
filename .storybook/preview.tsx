import {setStorageScope} from "./chrome-mock";
import "../src/styles.css";
import "./preview.css";
import {definePreview} from "@storybook/react-vite";
import queryClient from "../src/lib/queryClient";

export default definePreview({
    addons: [],
    parameters: {
        layout: "fullscreen",
    },
    beforeEach: ({id}) => {
        setStorageScope(id);
        queryClient.clear();
        window.location.hash = "";
    },
});