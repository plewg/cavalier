import { defineConfig } from "wxt";

// See https://wxt.dev/api/reference/wxt/interfaces/inlineconfig.html
const config = defineConfig({
    webExt: { startUrls: ["https://www.youtube.com/"] },
    dev: { server: { port: 3002 } },
    imports: false,
    modules: ["@wxt-dev/module-react"],
    manifest: {
        name: "Cavalier",
        description:
            "Reduce the noise, hide conent you've watched, or aren't interested in, permanently",
        version: "1.0.0", // TODO: use an env so we can set at build time
        permissions: ["cookies"],
        host_permissions: ["https://cavalier-beryl.vercel.app/*"],
        browser_specific_settings: {
            gecko: {
                id: "TODO",
                data_collection_permissions: {
                    required: ["none"],
                },
            },
        },
    },
});

export default config;
