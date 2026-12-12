import { browser } from "wxt/browser";
import { defineBackground } from "wxt/utils/define-background";

const background = defineBackground(() => {
    console.log("Hello background!", { id: browser.runtime.id });
});

export default background;
