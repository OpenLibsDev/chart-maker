// Type definitions for @openlibsdev/chart-maker 1.1.0: the library (src/chart-maker.js).
// Made from the library's own exports. Documentation: https://openlibs.dev/en/lib/chart-maker/

/** What create() returns (ChartMaker.create("#chart")). */
export interface ChartMakerInstance {
  /** Whether there is an undone change to redo. */
  canRedo: () => any;
  /** Whether there is a change to undo. */
  canUndo: () => any;
  /** Clears the journal of actions and messages. */
  clearJournal: () => any;
  /** Removes the chart and frees its resources. */
  destroy: () => any;
  /** A number from a value or a formula ("2*pi" once mathjs is loaded); 0 for an empty value. */
  evalNumber: (v?: any) => any;
  /** Saves the chart to a file: {format, filename, width, height, scale, quality, transparent, includeData}. */
  exportImage: (o?: any) => any;
  /** Whether the drawing animation is on. */
  getAnimation: () => any;
  /** The colors the chart is drawn with now, the ones set or those chosen to read on its background: {text, grid, title, legend, ticks, dataText, dataBackground} (dataBackground "": no background under the data, the chart's is transparent). */
  getColors: () => any;
  /** Countries of the map charts with their names in the current language. */
  getCountries: () => any;
  /** Returns the data as text lines, one row per line. */
  getDataLines: () => any;
  /** The journal of actions and messages: [{time, key, arg, type}]. */
  getJournal: () => any;
  /** Which optional chart libraries are on: {name: true/false}. */
  getLibraries: () => any;
  /** Current language of the chart texts. */
  getLocale: () => any;
  /** Returns a copy of the whole chart state: type, title, data, colors, background. */
  getState: () => any;
  /** A copy of the current theme: text, background and grid colors, font, palette. */
  getTheme: () => any;
  /** Current chart type. */
  getType: () => any;
  /** Lists the chart types with their keys, names in the current language and input kind. */
  getTypes: () => any;
  /** Puts a CSV table into the chart as the data of its current type; one undo step. */
  importCSV: (text?: any) => any;
  /** A journal entry as text in the current language. */
  journalText: (e?: any) => any;
  /** Loads mathjs for formulas in the data. */
  loadMath: () => any;
  /** Opens a project object made by projectData() or saveProject(). */
  loadProject: (obj?: any) => any;
  /** Adds an entry to the journal: text key, type (info, warning, error) and an argument. */
  log: (k?: any, ty?: any, arg?: any) => any;
  /** Whether mathjs is loaded. */
  mathReady: () => any;
  /** Unsubscribes from an event. */
  off: (ev?: any, cb?: any) => any;
  /** Subscribes to an event (statechange, history, locale, …); returns a function that unsubscribes. */
  on: (ev?: any, cb?: any) => any;
  /** Opens the print dialog with the chart. */
  printChart: (o?: any) => any;
  /** The project data that saveProject writes to a file, without downloading it (for autosave). */
  projectData: () => any;
  /** Redoes the undone change. */
  redo: () => any;
  /** Draws the chart again. */
  render: () => any;
  /** The finished picture (chart + data list) as a canvas, without saving it: { width, height } to draw at that size, or the chart’s own size × scale; includeData, transparent. */
  renderImage: (o?: any) => any;
  /** Downloads the chart as a project file. */
  saveProject: (o?: any) => any;
  /** Turns the drawing animation on or off. */
  setAnimation: (b?: any) => any;
  /** Sets the background: an ImageForge.Background description — none, a color, a gradient, a pattern or a picture (the older {type:"transparent"|"color"|"image"} form is still read). */
  setBackground: (bg?: any) => any;
  /** Sets the name of the data series. */
  setDatasetLabel: (s?: any) => any;
  /** Turns optional chart libraries on or off; a type that needs a turned-off library falls back to bar. */
  setLibraries: (m?: any) => any;
  /** Switches the language of the chart texts. */
  setLocale: (c?: any) => any;
  /** Replaces the whole state. To change one field, pass {...chart.getState(), field: value}. */
  setState: (s?: any) => any;
  /** Sets text, background and grid colors, the font and the palette: {fg, surface, grid, font, palette}. */
  setTheme: (th?: any) => any;
  /** Sets the chart title. */
  setTitle: (s?: any) => any;
  /** Sets the chart type by its key (bar, line, pie, radar, …). Returns the chart, so calls can be chained. */
  setType: (v?: any) => any;
  /** The chart (+ data list) as real vector SVG text, without saving it (a Promise); includeData, transparent. */
  svgString: (o?: any) => any;
  /** A text of the chart in the current language by its key. */
  t: (key?: any) => any;
  /** Undoes the last change. */
  undo: () => any;
  /** Waits until the chart is drawn (its type’s library may still be loading): a Promise of the instance; with no chart after ms (20000 by default) it is rejected with Error("no chart"). exportImage(), printChart() and svgString() wait by themselves, renderImage() does not. */
  whenReady: (ms?: any) => any;
  [member: string]: any;
}

/** Chart engine: 29 chart types drawn into a <canvas> in a container you give it. No UI of its own; you build the controls and call the API. Export to PNG, SVG, PDF and other image formats. */
declare const ChartMaker: {
  /** Name and version of the library: {name, version}. */
  readonly APP: { readonly name: string; readonly version: string; readonly created?: string; readonly [key: string]: any };
  /** The font-forge library used by the chart (with its font picker), for fonts on the chart and in exported images. */
  readonly FontForge: Record<string, any>;
  /** The image-forge library used by the chart (with its background picker), for image export and backgrounds. */
  readonly ImageForge: Record<string, any>;
  /** Creates a chart in a container (an element or a CSS selector) and returns the chart instance. */
  readonly create: (container?: any, options?: any) => ChartMakerInstance;
  /** Turns a CSV table into the data of a chart type: {lv: […]}, {xy: […]}, {multi: {…}} and so on. Columns go in the order of the data form; a header row is skipped. Throws an error with code "csv" for types that take no table. */
  readonly dataFromCSV: (text?: any, chartType?: any) => any;
  /** Decodes an image file (also HEIC and other formats the browser cannot open) to a data URL, for background pictures. */
  readonly decodeImage: (input?: any) => Promise<any>;
  /** Finds a named color by its name in the given language ("dark blue" → #00008b). */
  readonly findNamedColor: (text?: any, lang?: any) => Promise<any>;
  /** Lists the formats a chart can be exported to. */
  readonly listExportFormats: () => Promise<any>;
  /** Lists the named colors with their names in the given language. */
  readonly listNamedColors: (lang?: any) => Promise<any>;
  /** Loads country names in a language from a JSON file and registers them. */
  readonly loadCountriesJSON: (code?: any, url?: any) => any;
  /** Loads the texts of a language from a JSON file and registers them. */
  readonly loadLocaleJSON: (code?: any, url?: any) => any;
  /** Registered interface languages: {code: texts}. */
  readonly locales: Record<string, any>;
  /** Labels of the color field in the given language (the texts of the color picker), English for a missing language. */
  readonly namedColorTexts: (lang?: any) => Promise<any>;
  /** Reads CSV text: the separator (comma, semicolon or tab) is found from the first line; quotes are supported. Returns {sep, rows}. */
  readonly parseCSV: (text?: any) => any;
  /** Adds country names in a language, for the map charts. */
  readonly registerCountries: (code?: any, data?: any) => any;
  /** Adds the texts of an interface language (an object of strings) under its code. */
  readonly registerLocale: (code?: any, strings?: any) => any;
  /** Sets the addresses of files loaded on demand (world map data and others). */
  readonly setUrls: (o?: any) => any;
  /** Data for a text and font block: the font list, loading a font style, adding a font file, the block's labels in a language and the default values. */
  readonly textFontData: Record<string, any>;
  /** Version of the library. */
  readonly version: string;
};
export default ChartMaker;

export declare const APP: typeof ChartMaker["APP"];
export declare const FontForge: typeof ChartMaker["FontForge"];
export declare const ImageForge: typeof ChartMaker["ImageForge"];
export declare const create: typeof ChartMaker["create"];
export declare const dataFromCSV: typeof ChartMaker["dataFromCSV"];
export declare const decodeImage: typeof ChartMaker["decodeImage"];
export declare const findNamedColor: typeof ChartMaker["findNamedColor"];
export declare const listExportFormats: typeof ChartMaker["listExportFormats"];
export declare const listNamedColors: typeof ChartMaker["listNamedColors"];
export declare const loadCountriesJSON: typeof ChartMaker["loadCountriesJSON"];
export declare const loadLocaleJSON: typeof ChartMaker["loadLocaleJSON"];
export declare const namedColorTexts: typeof ChartMaker["namedColorTexts"];
export declare const parseCSV: typeof ChartMaker["parseCSV"];
export declare const registerCountries: typeof ChartMaker["registerCountries"];
export declare const registerLocale: typeof ChartMaker["registerLocale"];
export declare const setUrls: typeof ChartMaker["setUrls"];
export declare const textFontData: typeof ChartMaker["textFontData"];
export declare const version: typeof ChartMaker["version"];
