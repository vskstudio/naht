import "@fontsource-variable/bricolage-grotesque/opsz.css"
import "@fontsource/newsreader/500-italic.css"
import "@fontsource/newsreader/600-italic.css"
import "@fontsource/ibm-plex-mono/400.css"
import "@fontsource/ibm-plex-mono/500.css"
import "./app.css"
import { mount } from "svelte"
import App from "./App.svelte"
import { applyDocumentLocale } from "./i18n"

applyDocumentLocale()

const target = document.getElementById("app")
if (target) mount(App, { target })
