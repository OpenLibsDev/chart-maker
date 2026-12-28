# Chart maker

[![npm](https://img.shields.io/npm/v/@openlibsdev/chart-maker?label=npm&color=0d6efd)](https://www.npmjs.com/package/@openlibsdev/chart-maker) [![CI](https://github.com/OpenLibsDev/chart-maker/actions/workflows/ci.yml/badge.svg)](https://github.com/OpenLibsDev/chart-maker/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-198754)](https://github.com/OpenLibsDev/chart-maker/blob/main/LICENSE) [![Texts in 29 languages](https://img.shields.io/badge/texts-29_languages-6f42c1)](https://openlibs.dev/en/lib/chart-maker/)

**Chart engine: 29 chart types drawn into a <canvas> in a container you give it. No UI of its own; you build the controls and call the API. Export to PNG, SVG, PDF and other image formats.**

[Live app](https://openlibs.dev/en/app/chart-maker/) · [Documentation](https://openlibs.dev/en/lib/chart-maker/) · [Demo page](demo/index.html) · [npm](https://www.npmjs.com/package/@openlibsdev/chart-maker) · [All OpenLibs libraries](https://openlibs.dev/en/lib/)

<a href="https://openlibs.dev/en/app/chart-maker/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/OpenLibsDev/chart-maker/main/.github/screenshots/dark.png">
    <img src="https://raw.githubusercontent.com/OpenLibsDev/chart-maker/main/.github/screenshots/light.png" alt="Chart maker: the app" width="880">
  </picture>
</a>

`@openlibsdev/chart-maker` is the code of the free [Chart maker](https://openlibs.dev/en/app/chart-maker/) app on OpenLibs, in two parts:

- **the library** — `import ChartMaker from "@openlibsdev/chart-maker"`: an ES module with no interface and no texts, for your own UI;
- **the app** — `import { init } from "@openlibsdev/chart-maker/ui"`: the same app as on openlibs.dev, with its HTML template, styles, texts in 29 languages and a light and a dark theme, built on [App-Kit](https://github.com/OpenLibsDev/app-kit).

It runs in the browser: files are processed on the device and are not uploaded anywhere. Free, no sign-up.

**Documentation in 29 languages:** [العربية](https://openlibs.dev/ar/lib/chart-maker/) · [བོད་ཡིག](https://openlibs.dev/bo/lib/chart-maker/) · [Català](https://openlibs.dev/ca/lib/chart-maker/) · [Čeština](https://openlibs.dev/cs/lib/chart-maker/) · [Deutsch](https://openlibs.dev/de/lib/chart-maker/) · [English](https://openlibs.dev/en/lib/chart-maker/) · [Español](https://openlibs.dev/es/lib/chart-maker/) · [Euskara](https://openlibs.dev/eu/lib/chart-maker/) · [فارسی](https://openlibs.dev/fa/lib/chart-maker/) · [Français](https://openlibs.dev/fr/lib/chart-maker/) · [עברית](https://openlibs.dev/he/lib/chart-maker/) · [हिन्दी](https://openlibs.dev/hi/lib/chart-maker/) · [Hrvatski](https://openlibs.dev/hr/lib/chart-maker/) · [Magyar](https://openlibs.dev/hu/lib/chart-maker/) · [Bahasa Indonesia](https://openlibs.dev/id/lib/chart-maker/) · [Íslenska](https://openlibs.dev/is/lib/chart-maker/) · [Italiano](https://openlibs.dev/it/lib/chart-maker/) · [日本語](https://openlibs.dev/ja/lib/chart-maker/) · [한국어](https://openlibs.dev/ko/lib/chart-maker/) · [Polski](https://openlibs.dev/pl/lib/chart-maker/) · [Português](https://openlibs.dev/pt/lib/chart-maker/) · [Português (Brasil)](https://openlibs.dev/pt-BR/lib/chart-maker/) · [Română](https://openlibs.dev/ro/lib/chart-maker/) · [Русский](https://openlibs.dev/ru/lib/chart-maker/) · [Shqip](https://openlibs.dev/sq/lib/chart-maker/) · [Türkçe](https://openlibs.dev/tr/lib/chart-maker/) · [Українська](https://openlibs.dev/uk/lib/chart-maker/) · [简体中文](https://openlibs.dev/zh-Hans/lib/chart-maker/) · [繁體中文](https://openlibs.dev/zh-Hant/lib/chart-maker/)

## Install

```sh
npm install @openlibsdev/chart-maker
```

The app also needs `@openlibsdev/app-kit` and `bootstrap`:

```sh
npm install @openlibsdev/app-kit bootstrap
```

Or install nothing: the import maps below load everything from jsDelivr.

## The library

```js
import ChartMaker from "@openlibsdev/chart-maker";

const chart = ChartMaker.create("#chart");
chart.setState({
  ...chart.getState(),
  chartType: "bar",
  title: "Sales",
  lv: [{ label: "Q1", value: 12 }, { label: "Q2", value: 19 }, { label: "Q3", value: 15 }]
});
chart.on("statechange", () => console.log(chart.getType()));
chart.exportImage({ format: "png", filename: "sales", scale: 2 });
```

Without a build step:

```html
<script type="module">
  import ChartMaker from "https://cdn.jsdelivr.net/npm/@openlibsdev/chart-maker@1.1.0/+esm";
</script>
```

### Files loaded at run time

Some files are loaded only when they are needed (`@imagemagick/magick-wasm`, `@imagemagick/magick-wasm/magick.wasm`, `chart.js`, `chart.js/auto`, `dejavu-fonts/`, `google-fonts/`, `imagetracerjs`, `jspdf`). The library finds them through the page's import map, so add these entries (or point them at your own copies):

```html
<script type="importmap">
{
  "imports": {
    "@imagemagick/magick-wasm": "https://cdn.jsdelivr.net/npm/@imagemagick/magick-wasm@0.0.35/dist/index.js",
    "@imagemagick/magick-wasm/magick.wasm": "https://cdn.jsdelivr.net/npm/@imagemagick/magick-wasm@0.0.35/dist/magick.wasm",
    "chart.js": "https://esm.sh/chart.js@4.4.1",
    "chart.js/auto": "https://esm.sh/chart.js@4.4.1/auto",
    "dejavu-fonts/": "https://cdn.jsdelivr.net/npm/dejavu-fonts-ttf@2.37.3/ttf/",
    "google-fonts/": "https://fonts.googleapis.com/",
    "imagetracerjs": "https://cdn.jsdelivr.net/npm/imagetracerjs@1.2.6/+esm",
    "jspdf": "https://cdn.jsdelivr.net/npm/jspdf@4.2.1/+esm"
  }
}
</script>
```

### API

- `ChartMaker.APP` — Name and version of the library: {name, version}.
- `ChartMaker.FontForge` — The font-forge library used by the chart (with its font picker), for fonts on the chart and in exported images.
- `ChartMaker.ImageForge` — The image-forge library used by the chart (with its background picker), for image export and backgrounds.
- `ChartMaker.create(container, options)` — Creates a chart in a container (an element or a CSS selector) and returns the chart instance.
- `ChartMaker.dataFromCSV(text, chartType)` — Turns a CSV table into the data of a chart type: {lv: […]}, {xy: […]}, {multi: {…}} and so on. Columns go in the order of the data form; a header row is skipped. Throws an error with code "csv" for types that take no table.
- `ChartMaker.decodeImage(input)` — Decodes an image file (also HEIC and other formats the browser cannot open) to a data URL, for background pictures.
- `ChartMaker.findNamedColor(text, lang)` — Finds a named color by its name in the given language ("dark blue" → #00008b).
- `ChartMaker.listExportFormats()` — Lists the formats a chart can be exported to.
- `ChartMaker.listNamedColors(lang)` — Lists the named colors with their names in the given language.
- `ChartMaker.loadCountriesJSON(code, url)` — Loads country names in a language from a JSON file and registers them.
- `ChartMaker.loadLocaleJSON(code, url)` — Loads the texts of a language from a JSON file and registers them.
- `ChartMaker.locales` — Registered interface languages: {code: texts}.
- `ChartMaker.namedColorTexts(lang)` — Labels of the color field in the given language (the texts of the color picker), English for a missing language.
- `ChartMaker.parseCSV(text)` — Reads CSV text: the separator (comma, semicolon or tab) is found from the first line; quotes are supported. Returns {sep, rows}.
- `ChartMaker.registerCountries(code, data)` — Adds country names in a language, for the map charts.
- `ChartMaker.registerLocale(code, strings)` — Adds the texts of an interface language (an object of strings) under its code.
- `ChartMaker.setUrls(o)` — Sets the addresses of files loaded on demand (world map data and others).
- `ChartMaker.textFontData` — Data for a text and font block: the font list, loading a font style, adding a font file, the block's labels in a language and the default values.
- `ChartMaker.version` — Version of the library.

`ChartMaker.create("#chart")` returns an object (`chart`):

- `chart.canRedo()` — Whether there is an undone change to redo.
- `chart.canUndo()` — Whether there is a change to undo.
- `chart.clearJournal()` — Clears the journal of actions and messages.
- `chart.destroy()` — Removes the chart and frees its resources.
- `chart.evalNumber(v)` — A number from a value or a formula ("2*pi" once mathjs is loaded); 0 for an empty value.
- `chart.exportImage(o)` — Saves the chart to a file: {format, filename, width, height, scale, quality, transparent, includeData}.
- `chart.getAnimation()` — Whether the drawing animation is on.
- `chart.getColors()` — The colors the chart is drawn with now, the ones set or those chosen to read on its background: {text, grid, title, legend, ticks, dataText, dataBackground} (dataBackground "": no background under the data, the chart's is transparent).
- `chart.getCountries()` — Countries of the map charts with their names in the current language.
- `chart.getDataLines()` — Returns the data as text lines, one row per line.
- `chart.getJournal()` — The journal of actions and messages: [{time, key, arg, type}].
- `chart.getLibraries()` — Which optional chart libraries are on: {name: true/false}.
- `chart.getLocale()` — Current language of the chart texts.
- `chart.getState()` — Returns a copy of the whole chart state: type, title, data, colors, background.
- `chart.getTheme()` — A copy of the current theme: text, background and grid colors, font, palette.
- `chart.getType()` — Current chart type.
- `chart.getTypes()` — Lists the chart types with their keys, names in the current language and input kind.
- `chart.importCSV(text)` — Puts a CSV table into the chart as the data of its current type; one undo step.
- `chart.journalText(e)` — A journal entry as text in the current language.
- `chart.loadMath()` — Loads mathjs for formulas in the data.
- `chart.loadProject(obj)` — Opens a project object made by projectData() or saveProject().
- `chart.log(k, ty, arg)` — Adds an entry to the journal: text key, type (info, warning, error) and an argument.
- `chart.mathReady()` — Whether mathjs is loaded.
- `chart.off(ev, cb)` — Unsubscribes from an event.
- `chart.on(ev, cb)` — Subscribes to an event (statechange, history, locale, …); returns a function that unsubscribes.
- `chart.printChart(o)` — Opens the print dialog with the chart.
- `chart.projectData()` — The project data that saveProject writes to a file, without downloading it (for autosave).
- `chart.redo()` — Redoes the undone change.
- `chart.render()` — Draws the chart again.
- `chart.renderImage(o)` — The finished picture (chart + data list) as a canvas, without saving it: { width, height } to draw at that size, or the chart’s own size × scale; includeData, transparent.
- `chart.saveProject(o)` — Downloads the chart as a project file.
- `chart.setAnimation(b)` — Turns the drawing animation on or off.
- `chart.setBackground(bg)` — Sets the background: an ImageForge.Background description — none, a color, a gradient, a pattern or a picture (the older {type:"transparent"|"color"|"image"} form is still read).
- `chart.setDatasetLabel(s)` — Sets the name of the data series.
- `chart.setLibraries(m)` — Turns optional chart libraries on or off; a type that needs a turned-off library falls back to bar.
- `chart.setLocale(c)` — Switches the language of the chart texts.
- `chart.setState(s)` — Replaces the whole state. To change one field, pass {...chart.getState(), field: value}.
- `chart.setTheme(th)` — Sets text, background and grid colors, the font and the palette: {fg, surface, grid, font, palette}.
- `chart.setTitle(s)` — Sets the chart title.
- `chart.setType(v)` — Sets the chart type by its key (bar, line, pie, radar, …). Returns the chart, so calls can be chained.
- `chart.svgString(o)` — The chart (+ data list) as real vector SVG text, without saving it (a Promise); includeData, transparent.
- `chart.t(key)` — A text of the chart in the current language by its key.
- `chart.undo()` — Undoes the last change.
- `chart.whenReady(ms)` — Waits until the chart is drawn (its type’s library may still be loading): a Promise of the instance; with no chart after ms (20000 by default) it is rejected with Error("no chart"). exportImage(), printChart() and svgString() wait by themselves, renderImage() does not.

The full reference, in 29 languages: https://openlibs.dev/en/lib/chart-maker/ · TypeScript types: `index.d.ts`.

## React, Vue and Svelte

Ready components, one file each: they draw when they mount, follow new props and clean up when they unmount.

- React 18 and 19: [`examples/react/SalesChart.jsx`](https://github.com/OpenLibsDev/chart-maker/blob/main/examples/react/SalesChart.jsx)
- Vue 3 (`<script setup>`): [`examples/vue/SalesChart.vue`](https://github.com/OpenLibsDev/chart-maker/blob/main/examples/vue/SalesChart.vue)
- Svelte 5 (runes): [`examples/svelte/SalesChart.svelte`](https://github.com/OpenLibsDev/chart-maker/blob/main/examples/svelte/SalesChart.svelte)

Install the library with npm, and give the page the import map of the files it loads at run time (above). With server rendering (Next.js, Nuxt, SvelteKit), show the component only in the browser. On the [documentation page](https://openlibs.dev/en/lib/chart-maker/#usage) each one opens as a ready Vite project on StackBlitz.

## The app

The whole app in a page of yours: Bootstrap 5.3 for the look, an import map for the modules, an element where the app goes.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chart maker</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
  <script type="importmap">
  {
    "imports": {
      "@openlibsdev/chart-maker": "https://cdn.jsdelivr.net/npm/@openlibsdev/chart-maker@1.1.0/src/chart-maker.js",
      "@openlibsdev/chart-maker/ui": "https://cdn.jsdelivr.net/npm/@openlibsdev/chart-maker@1.1.0/src/chart-maker_ui.js",
      "@openlibsdev/chart-maker/": "https://cdn.jsdelivr.net/npm/@openlibsdev/chart-maker@1.1.0/",
      "@openlibsdev/image-forge": "https://cdn.jsdelivr.net/npm/@openlibsdev/image-forge@1.1.0/src/image-forge.js",
      "@openlibsdev/image-forge/ui": "https://cdn.jsdelivr.net/npm/@openlibsdev/image-forge@1.1.0/src/image-forge_ui.js",
      "@openlibsdev/image-forge/": "https://cdn.jsdelivr.net/npm/@openlibsdev/image-forge@1.1.0/",
      "@openlibsdev/font-forge": "https://cdn.jsdelivr.net/npm/@openlibsdev/font-forge@1.1.0/src/font-forge.js",
      "@openlibsdev/font-forge/ui": "https://cdn.jsdelivr.net/npm/@openlibsdev/font-forge@1.1.0/src/font-forge_ui.js",
      "@openlibsdev/font-forge/": "https://cdn.jsdelivr.net/npm/@openlibsdev/font-forge@1.1.0/",
      "@openlibsdev/app-kit": "https://cdn.jsdelivr.net/npm/@openlibsdev/app-kit@1.0.0/src/app-kit/app-kit.js",
      "@openlibsdev/app-kit/shared/": "https://cdn.jsdelivr.net/npm/@openlibsdev/app-kit@1.0.0/src/shared/",
      "@openlibsdev/text-to-speech": "https://cdn.jsdelivr.net/npm/@openlibsdev/text-to-speech@1.0.0/src/text-to-speech.js",
      "@openlibsdev/text-to-speech/ui": "https://cdn.jsdelivr.net/npm/@openlibsdev/text-to-speech@1.0.0/src/text-to-speech_ui.js",
      "@openlibsdev/text-to-speech/": "https://cdn.jsdelivr.net/npm/@openlibsdev/text-to-speech@1.0.0/",
      "@imagemagick/magick-wasm": "https://cdn.jsdelivr.net/npm/@imagemagick/magick-wasm@0.0.35/dist/index.js",
      "@imagemagick/magick-wasm/magick.wasm": "https://cdn.jsdelivr.net/npm/@imagemagick/magick-wasm@0.0.35/dist/magick.wasm",
      "@popperjs/core": "https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/+esm",
      "@sgratzl/chartjs-chart-boxplot": "https://esm.sh/@sgratzl/chartjs-chart-boxplot@4.4.5?external=chart.js",
      "@simonwep/pickr": "https://cdn.jsdelivr.net/npm/@simonwep/pickr@1.10.2/dist/pickr.min.mjs",
      "@simonwep/pickr/dist/themes/classic.min.css": "https://cdn.jsdelivr.net/npm/@simonwep/pickr@1.10.2/dist/themes/classic.min.css",
      "bootstrap": "https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.esm.min.js",
      "canvas2svg": "https://esm.sh/canvas2svg@1.0.16",
      "chart.js": "https://esm.sh/chart.js@4.4.1",
      "chart.js/auto": "https://esm.sh/chart.js@4.4.1/auto",
      "chartjs-adapter-date-fns": "https://esm.sh/chartjs-adapter-date-fns@3.0.0?external=chart.js",
      "chartjs-chart-error-bars": "https://esm.sh/chartjs-chart-error-bars@4.4.5?external=chart.js",
      "chartjs-chart-financial": "https://esm.sh/chartjs-chart-financial@0.2.1?external=chart.js",
      "chartjs-chart-funnel": "https://esm.sh/chartjs-chart-funnel@4.2.5?external=chart.js",
      "chartjs-chart-geo": "https://esm.sh/chartjs-chart-geo@4.3.6?external=chart.js",
      "chartjs-chart-graph": "https://esm.sh/chartjs-chart-graph@4.3.5?external=chart.js",
      "chartjs-chart-matrix": "https://esm.sh/chartjs-chart-matrix@2.1.1?external=chart.js",
      "chartjs-chart-sankey": "https://esm.sh/chartjs-chart-sankey@0.14.0?external=chart.js",
      "chartjs-chart-treemap": "https://esm.sh/chartjs-chart-treemap@3.1.0?external=chart.js",
      "chartjs-chart-venn": "https://esm.sh/chartjs-chart-venn@4.3.7?external=chart.js",
      "chartjs-chart-wordcloud": "https://esm.sh/chartjs-chart-wordcloud@4.4.5?external=chart.js",
      "chartjs-plugin-annotation": "https://esm.sh/chartjs-plugin-annotation@3.1.0?external=chart.js",
      "chartjs-plugin-crosshair": "https://esm.sh/chartjs-plugin-crosshair@2.0.0?external=chart.js",
      "chartjs-plugin-datalabels": "https://esm.sh/chartjs-plugin-datalabels@2.2.0?external=chart.js",
      "chartjs-plugin-trendline": "https://esm.sh/chartjs-plugin-trendline@3.3.0?external=chart.js",
      "chartjs-plugin-zoom": "https://esm.sh/chartjs-plugin-zoom@2.2.0?external=chart.js",
      "dejavu-fonts/": "https://cdn.jsdelivr.net/npm/dejavu-fonts-ttf@2.37.3/ttf/",
      "google-fonts/": "https://fonts.googleapis.com/",
      "harfbuzzjs": "https://cdn.jsdelivr.net/npm/harfbuzzjs@1.6.4/dist/index.mjs",
      "imagetracerjs": "https://cdn.jsdelivr.net/npm/imagetracerjs@1.2.6/+esm",
      "jspdf": "https://cdn.jsdelivr.net/npm/jspdf@4.2.1/+esm",
      "mathjs": "https://esm.sh/mathjs@12.4.3",
      "topojson-client": "https://esm.sh/topojson-client@3.1.0"
    }
  }
  </script>
</head>
<body>
  <main class="container py-3">
    <div data-ol-mount></div>
  </main>
  <script type="module">
    import { init } from "@openlibsdev/chart-maker/ui";
    const app = await init({ lang: "en" });
  </script>
</body>
</html>
```

`init(options)` builds the app and resolves with it (`App` in `ui.d.ts`):

- `lang` — the language of its texts, one of the 29 below; `"en"` by default;
- `mount` — where it goes: an element or a CSS selector; by default the element with `data-ol-mount`, else the end of `<body>`;
- `template` — the address of your own template (see below).

The running app: `app.setLang("de")`, `app.log("ok", "Done")`, `app.project()` (the project as an object), `app.exportProject()`, `app.openProject(data)`, `app.t(key)` …

### Language and theme

The texts come in 29 languages: `ar`, `bo`, `ca`, `cs`, `de`, `en`, `es`, `eu`, `fa`, `fr`, `he`, `hi`, `hr`, `hu`, `id`, `is`, `it`, `ja`, `ko`, `pl`, `pt`, `pt-BR`, `ro`, `ru`, `sq`, `tr`, `uk`, `zh-Hans`, `zh-Hant`. Switch without a reload with `app.setLang(code)` or with the event the OpenLibs apps listen to:

```js
document.dispatchEvent(new CustomEvent("app:lang", { detail: { code: "de" } }));
```

The app sets `<html lang dir>`: Arabic, Hebrew and Persian go right to left.

The light or dark look is Bootstrap's `data-bs-theme` on `<html>`. After you switch it, tell the app, so that what it draws itself (canvases, previews) follows:

```js
document.documentElement.setAttribute("data-bs-theme", "dark");
document.dispatchEvent(new CustomEvent("app:theme", { detail: { mode: "dark", dark: true } }));
```

### The template

The app's markup is `src/chart-maker_tpl.html`: blocks (`<template data-block="name">`) that go into App-Kit's frame — the title bar, the toolbar, the "Settings" and "Result" cards, the windows. Its texts are keys (`data-i18n="key"`), filled from `src/locales/<lang>.json`.

- **One block of your own**: put `<template data-block="name">…</template>` into your page; the app takes it instead of its own.
- **A template of your own**: copy `src/chart-maker_tpl.html`, change it, and pass its address: `init({ template: "/my/chart-maker_tpl.html" })`.
- **Only some blocks**: a template that builds on this one gives only the blocks it changes: `<template data-extends="@openlibsdev/chart-maker/src/chart-maker_tpl.html"></template>` and then its blocks (the address is found through the import map).

Keep the `id` and `data-*` attributes the code uses; the classes and the layout are yours. The common styles are `src/shared/layout.css` of App-Kit (linked by the app when the page does not), its own are in `src/chart-maker.css`.

### Working offline

The toolbar gets an **Offline** button: it keeps the app and everything it needs on the device, so the app opens and works without the network. It needs one file on your site, App-Kit's service worker: copy `src/app-kit/offline-worker.js` of `@openlibsdev/app-kit` next to your page as `sw.js` and register it there:

```html
<script>
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js");
</script>
```

Without it there is no button, so a page never shows one that cannot work. The worker serves only the files the button kept (your site's files from the network first, so an update is never mixed with old code; the kept copy only without the network); every other request of your site goes to the network as before. The button's texts come in the 29 languages.

### Demo

`demo/index.html` is a page with the app, a light / dark switch and a language menu. Serve the package folder and open it:

```sh
npx serve .
# then http://localhost:3000/demo/
```

It loads the package's own files from `../src/` and the rest from jsDelivr. Its `sw.js` is App-Kit's worker: the Offline button works there too.

## Dependencies

| Package | Version | License |
|---|---|---|
| [@imagemagick/magick-wasm](https://github.com/dlemstra/magick-wasm) | 0.0.35 | Apache-2.0 |
| [@popperjs/core](https://github.com/floating-ui/floating-ui) | 2.11.8 | MIT |
| [@sgratzl/chartjs-chart-boxplot](https://github.com/sgratzl/chartjs-chart-boxplot) | 4.4.5 | MIT |
| [@simonwep/pickr](https://github.com/simonwep/pickr#readme) | 1.10.2 | MIT |
| [bootstrap](https://getbootstrap.com/) | 5.3.9 | MIT |
| [bootstrap-icons](https://icons.getbootstrap.com/) | 1.11.3 | MIT |
| [canvas2svg](https://gliffy.github.io/canvas2svg/) | 1.0.16 | MIT |
| [chart.js](https://www.chartjs.org) | 4.4.1 | MIT |
| [chartjs-adapter-date-fns](https://www.chartjs.org) | 3.0.0 | MIT |
| [chartjs-chart-error-bars](https://github.com/sgratzl/chartjs-chart-error-bars) | 4.4.5 | MIT |
| [chartjs-chart-financial](https://github.com/chartjs/chartjs-chart-financial) | 0.2.1 | MIT |
| [chartjs-chart-funnel](https://github.com/sgratzl/chartjs-chart-funnel) | 4.2.5 | MIT |
| [chartjs-chart-geo](https://github.com/sgratzl/chartjs-chart-geo) | 4.3.6 | MIT |
| [chartjs-chart-graph](https://github.com/sgratzl/chartjs-chart-graph) | 4.3.5 | MIT |
| [chartjs-chart-matrix](https://chartjs-chart-matrix.pages.dev/) | 2.1.1 | MIT |
| [chartjs-chart-sankey](https://github.com/kurkle/chartjs-chart-sankey#readme) | 0.14.0 | MIT |
| [chartjs-chart-treemap](https://chartjs-chart-treemap.pages.dev/) | 3.1.0 | MIT |
| [chartjs-chart-venn](https://github.com/upsetjs/chartjs-chart-venn) | 4.3.7 | MIT |
| [chartjs-chart-wordcloud](https://github.com/sgratzl/chartjs-chart-wordcloud) | 4.4.5 | MIT |
| [chartjs-plugin-annotation](https://www.chartjs.org/chartjs-plugin-annotation/index) | 3.1.0 | MIT |
| [chartjs-plugin-crosshair](https://github.com/abelheinsbroek/chartjs-plugin-crosshair) | 2.0.0 | MIT |
| [chartjs-plugin-datalabels](https://chartjs-plugin-datalabels.netlify.app) | 2.2.0 | MIT |
| [chartjs-plugin-trendline](https://github.com/Makanz/chartjs-plugin-trendline#readme) | 3.3.0 | MIT |
| [chartjs-plugin-zoom](https://www.chartjs.org/chartjs-plugin-zoom/) | 2.2.0 | MIT |
| [dejavu-fonts-ttf](https://dejavu-fonts.github.io/) | 2.37.3 | Bitstream-Vera |
| [Google Fonts](https://fonts.google.com/) |  | OFL-1.1 (each font its own) |
| [harfbuzzjs](https://harfbuzz.github.io/harfbuzzjs) | 1.6.4 | MIT |
| [imagetracerjs](https://github.com/jankovicsandras/imagetracerjs#readme) | 1.2.6 | Unlicense |
| [jspdf](https://github.com/parallax/jsPDF) | 4.2.1 | MIT |
| [mathjs](https://mathjs.org) | 12.4.3 | Apache-2.0 |
| [topojson-client](https://github.com/topojson/topojson-client) | 3.1.0 | ISC |

Each is loaded from its own address (jsDelivr, esm.sh, unpkg or the import map you give); this package holds none of their files.

## Contributing

Bug reports, ideas and better translations are welcome: see [CONTRIBUTING.md](https://github.com/OpenLibsDev/chart-maker/blob/main/CONTRIBUTING.md). A security problem: please report it privately, as [SECURITY.md](https://github.com/OpenLibsDev/chart-maker/blob/main/SECURITY.md) says.

## License

MIT © 2026 OpenLibs team · [openlibs.dev](https://openlibs.dev)
