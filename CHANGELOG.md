# Changelog

## 1.1.0

- dataFromCSV(text, type) turns a CSV table into the data fields of a chart type, parseCSV(text) gives its rows, and an instance has importCSV(text) (one undo step).
- The app in the package: its interface (`src/chart-maker_ui.js`, `import { init } from "@openlibsdev/chart-maker/ui"`), its HTML template (`src/chart-maker_tpl.html`), styles and texts in 29 languages, a demo page (`demo/index.html`) and types (`ui.d.ts`). `init({ template })` takes a template of your own. The app is built on [`@openlibsdev/app-kit`](https://github.com/OpenLibsDev/app-kit).
- Release notes: https://openlibs.dev/en/blog/chart-maker-library-1-1-0/

## 1.0.3

- No changes in the library code: the version number follows the app on openlibs.dev, whose 1.0.3 shows the app's own name in the Journal window.

## 1.0.2

First release in the @openlibsdev organization on npm and on GitHub. Versions 1.0.0 and 1.0.1 were taken by an earlier, deleted package and npm never allows a version number again, so this release is 1.0.2.

Documentation: https://openlibs.dev/en/lib/chart-maker/
