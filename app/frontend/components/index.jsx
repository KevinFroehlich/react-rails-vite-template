import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

let root = null;
let mountedElement = null;

document.addEventListener("turbo:load", () => {
    const element = document.querySelector("#root");

    if (!element) return;

    if (element !== mountedElement) {
        if (root) {
            root.unmount();
        }

        root = createRoot(element);
        mountedElement = element;
    }

    root.render(<App />);
});

document.addEventListener("turbo:before-cache", () => {
    if (root) {
        root.unmount();
        root = null;
        mountedElement = null;
    }
});
