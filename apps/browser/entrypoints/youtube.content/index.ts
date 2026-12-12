import "./youtube.css";

import { defineContentScript } from "wxt/utils/define-content-script";

const contentScript = defineContentScript({
    matches: ["*://*.youtube.com/*"],
    runAt: "document_idle",
    main() {
        console.log("Hello content.", window.location);
        // TODO: scan page for video elements
        // TODO: register for document changes to re-scan for videos
        // TODO: request hidden videos for all found video ids & on any changes (maybe from the background script?)
        // TODO: apply cavalier ui (add overlay buttons)
        // TODO: hide elements (add class: .cavalier-...)
    },
});

export default contentScript;
