/*!
 * chart-maker_ui — the Chart-Maker app: its template (chart-maker_tpl.html, in App-Kit's frame) bound to
 * chart-maker.js (the chart, every setting, the data form of each chart type, annotations, CSV and JSON data,
 * the picture download, print). What every app has (the frame, texts, intro, help, journal, project file, autosave,
 * shortcuts, footer) comes from App-Kit; undo / redo and the journal lines are the chart engine's own (it keeps
 * the history of the chart).
 *
 *   init({ lang, mount }) -> Promise<App-Kit app>      mount: where the app goes when the page does not hold it yet
 *
 * The data form, the data sets and the annotations are copies of the template's pieces (data-table, data-row,
 * data-set, annotation…), and the chart type list is the template's list ({all}, {popular}, {bar}…), so this file
 * has no HTML or CSS of its own.
 * Color fields are the site's shared color picker (src/shared/color-picker.js) with ImageMagick's named colors,
 * which chart-maker.js takes from image-forge.js: autoEnhance(root) / enhanceColorInput(input).
 *
 * License: MIT.
 */
import ChartMaker from "./chart-maker.js";
import { createApp, mountApp } from "@openlibsdev/app-kit";
import { fill } from "@openlibsdev/app-kit/shared/tpl.js";
import { autoEnhance as enhanceColors, enhanceColorInput } from "@openlibsdev/app-kit/shared/color-picker.js";
import { mountSaveBlock, mountBackground } from "@openlibsdev/image-forge/ui";

const $ = (id) => document.getElementById(id);
/* a color as #rrggbb, the form a color field takes (one it cannot read: black, as the field itself does) */
function hex6(c) {
    c = String(c || "").trim();
    if (/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(c)) return c.slice(0, 7).toLowerCase();
    if (/^#[0-9a-f]{3,4}$/i.test(c)) return "#" + c.slice(1, 4).split("").map((x) => x + x).join("").toLowerCase();
    const m = /^rgba?\(([^)]+)\)$/i.exec(c);
    if (m) return "#" + m[1].split(",").slice(0, 3).map((v) => ("0" + Math.max(0, Math.min(255, Math.round(parseFloat(v)))).toString(16)).slice(-2)).join("");
    return "#000000";
}
const APP = ChartMaker.APP;
const TEMPLATE = new URL("./chart-maker_tpl.html", import.meta.url);
const LOCALES = new URL("./locales/", import.meta.url);
const WORLD_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json";
/* {popular} in the template's chart type list */
const POPULAR = ["bar", "line", "area", "horizontalBar", "pie", "doughnut", "scatter"];
/* the data form of each kind of chart: the list in the state, its columns [text key, field, kind, placeholder key], a new row */
const TABLES = {
    lv:     { list: "lv",     cols: [["col_label", "label", "text"], ["col_value", "value", "number"]], row: () => ({ label: "", value: 0 }) },
    xy:     { list: "xy",     cols: [["col_x", "x", "number"], ["col_y", "y", "number"]], row: () => ({ x: 0, y: 0 }) },
    xyr:    { list: "xyr",    cols: [["col_x", "x", "number"], ["col_y", "y", "number"], ["col_r", "r", "number"]], row: () => ({ x: 0, y: 0, r: 5 }) },
    box:    { list: "box",    cols: [["col_label", "label", "text"], ["col_values", "values", "text", "col_values"]], row: () => ({ label: "", values: "" }) },
    tree:   { list: "tree",   cols: [["col_label", "label", "text"], ["col_value", "value", "number"], ["col_group", "group", "text"]], row: () => ({ label: "", value: 0, group: "" }) },
    matrix: { list: "matrix", cols: [["col_x", "x", "text"], ["col_y", "y", "text"], ["col_v", "v", "number"]], row: () => ({ x: "", y: "", v: 0 }) },
    sankey: { list: "sankey", cols: [["col_from", "from", "text"], ["col_to", "to", "text"], ["col_flow", "flow", "number"]], row: () => ({ from: "", to: "", flow: 1 }) },
    geo:    { list: "geo",    cols: [["col_region", "region", "country"], ["col_value", "value", "number"]], row: (countries) => ({ region: countries[0] ? countries[0].value : "", value: 0 }) },
    err:    { list: "err",    cols: [["col_label", "label", "text"], ["col_value", "value", "number"], ["col_error", "error", "number"]], row: () => ({ label: "", value: 0, error: 0 }) },
    ohlc:   { list: "ohlc",   cols: [["col_date", "t", "text"], ["col_o", "o", "number"], ["col_h", "h", "number"], ["col_l", "l", "number"], ["col_c", "c", "number"]], row: () => ({ t: "", o: 0, h: 0, l: 0, c: 0 }) },
    venn:   { list: "venn",   cols: [["col_sets", "sets", "text"], ["col_value", "value", "number"]], row: () => ({ sets: "", value: 0 }) },
    // the edges of a graph (its nodes are a field above the table)
    graph:  { list: (s) => (s.graph || (s.graph = { nodes: [], edges: [] })).edges || (s.graph.edges = []),
              cols: [["col_from", "from", "text"], ["col_to", "to", "text"]], row: () => ({ from: "", to: "" }) }
};
/* the rows of "Advanced" that matter for a chart type */
const CARTESIAN = ["bar", "line", "area", "horizontalBar", "scatter", "bubble", "stackedBar", "groupedBar", "multiLine", "combo", "errorBar", "candlestick", "ohlc"];
const MULTI = ["bar", "line", "area", "horizontalBar", "stackedBar", "groupedBar", "multiLine", "combo"];
const LABELLED = ["bar", "line", "area", "horizontalBar", "pie", "doughnut", "radar", "polarArea", "scatter", "bubble", "stackedBar", "groupedBar", "multiLine", "combo", "errorBar"];
function rowsFor(type, info) {
    const line = info.ctype === "line" || type === "area" || type === "multiLine";
    const cart = CARTESIAN.indexOf(type) >= 0;
    return { row_subtitle: true, row_tension: line, row_stepped: line, row_fill: line, row_spangaps: line, row_decimation: line || type === "scatter",
             row_logy: cart, row_stacked: MULTI.indexOf(type) >= 0, row_datalabels: LABELLED.indexOf(type) >= 0, row_zoom: cart, row_annotations: cart,
             row_trendline: line || type === "scatter", row_crosshair: cart, row_legend: true, row_point: line || type === "scatter" || type === "bubble",
             row_linewidth: line, row_dashed: line };
}
const parseNums = (s) => String(s).split(",").map((x) => Number(x.trim())).filter((n) => !isNaN(n));
const parseList = (s) => String(s).split(",").map((x) => x.trim()).filter((x) => x.length);

/* Pickr button + "named color" field with ImageMagick's named colors (chart-maker.js takes them from image-forge.js) */
function autoEnhance(root) {
    return enhanceColors({ root: root, colors: ChartMaker.listNamedColors, texts: ChartMaker.namedColorTexts });
}
function injectOwnCss() {
    if (document.querySelector('link[href$="chart-maker.css"]')) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = new URL("./chart-maker.css", import.meta.url).href;
    document.head.appendChild(link);
}

let started = null;
function init(options) {
    if (started) return started;
    started = start(options || {});
    return started;
}

async function start(o) {
    injectOwnCss();
    // the frame first: the chart engine draws into its #chart
    await mountApp({ slug: "chart-maker", name: APP.name, version: APP.version, template: o.template || TEMPLATE, mount: o.mount });
    const cm = ChartMaker.create("#chart", { locale: o.lang || "en", urls: { worldUrl: WORLD_URL } });
    // the engine's messages under the chart; while there is no chart they stand in its place instead (not twice)
    cm.on("message", function (m) { const s = document.querySelector("#chart .cm-stage-msg"); $("msg").textContent = m && !(s && !s.hidden) ? m : ""; });
    let app = null, ready = false, state = cm.getState(), types = {}, countries = null, typesFilled = false;
    let bgBlock = null, saveBlock = null;
    const t = (k, p) => (app ? app.t(k, p) : k);
    const piece = (name) => app.piece(name);
    /* every change of the chart: one undo step of the engine, the chart drawn again */
    function commit() { cm.setState(JSON.parse(JSON.stringify(state))); }
    function applyNum(row, key, raw, el) {
        const set = function (n) { row[key] = n; if (el) el.value = n; commit(); };
        const n = cm.evalNumber(raw);
        if (!isNaN(n)) return set(n);
        // an expression (2*pi, sqrt(2)…): the math library is loaded the first time
        if (!cm.mathReady()) cm.loadMath().then(function () { const n2 = cm.evalNumber(raw); set(isFinite(n2) ? n2 : 0); }).catch(function () { set(0); });
        else set(0);
    }

    /* ----- the data form of the chart type ----- */
    function kindOf() { return (types[state.chartType] || { input: "lv" }).input; }
    function buildTable(form) {
        const arr = typeof form.list === "function" ? form.list(state) : (state[form.list] || (state[form.list] = []));
        const box = piece("data-table"), head = box.querySelector("thead tr"), action = head.lastElementChild, body = box.querySelector("tbody");
        form.cols.forEach(function (c) { const th = piece("data-th"); th.textContent = t(c[0]); head.insertBefore(th, action); });
        arr.forEach(function (row, i) {
            const tr = piece("data-row"), end = tr.lastElementChild;
            form.cols.forEach(function (c) {
                const key = c[1];
                let td, field;
                if (c[2] === "country") {
                    td = piece("data-td-country"); field = td.querySelector("select");
                    const items = countries.map(function (x) { return { value: x.value, text: x.label, selected: x.value === row[key] }; });
                    if (row[key] && !countries.some(function (x) { return x.value === row[key]; })) items.unshift({ value: row[key], text: row[key], selected: true });
                    fill(td, { countries: items });
                    field.addEventListener("change", function () { row[key] = field.value; commit(); });
                } else {
                    td = piece("data-td"); field = td.querySelector("input");
                    field.value = row[key] != null ? row[key] : "";
                    if (c[3]) field.placeholder = t(c[3]);
                    field.addEventListener("change", c[2] === "number" ? function () { applyNum(row, key, field.value, field); } : function () { row[key] = field.value; commit(); });
                }
                field.setAttribute("aria-label", t(c[0]) + " " + (i + 1));
                tr.insertBefore(td, end);
            });
            tr.querySelector('[data-ol="remove"]').addEventListener("click", function () { arr.splice(i, 1); renderInputs(); commit(); });
            body.appendChild(tr);
        });
        box.querySelector('[data-ol="add"]').addEventListener("click", function () { arr.push(form.row(countries || [])); renderInputs(); commit(); });
        return box;
    }
    function buildFunc() {
        if (!state.func) state.func = { expr: "sin(x)", xmin: -10, xmax: 10, samples: 200 };
        const f = state.func, box = piece("data-func");
        box.querySelectorAll("[data-key]").forEach(function (el) {
            const k = el.dataset.key;
            el.value = f[k];
            el.addEventListener("change", function () { f[k] = k === "expr" ? el.value : Number(el.value); commit(); });
        });
        return box;
    }
    function buildGraph() {
        const box = piece("data-graph"), nodes = box.querySelector('[data-key="nodes"]');
        const g = state.graph || (state.graph = { nodes: [], edges: [] });
        nodes.value = (g.nodes || []).join(", ");
        nodes.addEventListener("change", function () { g.nodes = parseList(nodes.value); commit(); });
        box.querySelector('[data-ol="edges"]').appendChild(buildTable(TABLES.graph));
        return box;
    }
    function buildGauge() {
        const g = state.gauge || (state.gauge = { value: 65, max: 100, label: "" }), box = piece("data-gauge");
        box.querySelectorAll("[data-key]").forEach(function (el) {
            const k = el.dataset.key;
            el.value = g[k] != null ? g[k] : "";
            el.addEventListener("change", k === "label" ? function () { g.label = el.value; commit(); } : function () { applyNum(g, k, el.value, el); });
        });
        return box;
    }
    function buildMulti() {
        const m = state.multi, box = piece("data-multi"), sets = box.querySelector('[data-ol="sets"]');
        const combo = (types[state.chartType] || {}).combo;
        const cats = box.querySelector('[data-key="labels"]');
        cats.value = m.labels.join(", ");
        cats.addEventListener("change", function () { m.labels = parseList(cats.value); commit(); });
        m.datasets.forEach(function (ds, i) {
            const card = piece("data-set"), field = function (k) { return card.querySelector('[data-key="' + k + '"]'); };
            const name = field("label"), kind = field("type"), data = field("data");
            name.value = ds.label;
            name.addEventListener("change", function () { ds.label = name.value; commit(); });
            if (combo) { kind.value = ds.type || "bar"; kind.addEventListener("change", function () { ds.type = kind.value; commit(); }); }
            else kind.remove();
            data.id = "cmSet" + i;
            if (data.previousElementSibling && data.previousElementSibling.tagName === "LABEL") data.previousElementSibling.htmlFor = data.id;
            data.value = ds.data.join(", ");
            data.addEventListener("change", function () { ds.data = parseNums(data.value); commit(); });
            card.querySelector('[data-ol="remove"]').addEventListener("click", function () { m.datasets.splice(i, 1); renderInputs(); commit(); });
            sets.appendChild(card);
        });
        const base = combo ? "bar" : (types[state.chartType] || { ctype: "bar" }).ctype;
        box.querySelector('[data-ol="add"]').addEventListener("click", function () {
            m.datasets.push({ label: "Set " + (m.datasets.length + 1), type: base, data: m.labels.map(function () { return 0; }) });
            renderInputs(); commit();
        });
        return box;
    }
    function buildAnnotations() {
        const box = $("annBox");
        if (!state.annotations) state.annotations = [];
        box.replaceChildren.apply(box, state.annotations.map(function (a, i) {
            const card = piece("annotation"), field = function (k) { return card.querySelector('[data-key="' + k + '"]'); };
            const bind = function (k, def, read, then) {
                const el = field(k);
                el.value = a[k] != null && a[k] !== "" ? a[k] : def;
                el.addEventListener("change", function () { a[k] = read(el.value); commit(); if (then) then(); });
            };
            bind("type", "line", String, buildAnnotations);
            bind("axis", "y", String);
            bind("value", 0, Number);
            if ((a.type || "line") === "box") bind("value2", 0, Number); else field("value2").remove();
            bind("label", "", String);
            bind("color", "#e15759", String);
            card.querySelector('[data-ol="remove"]').addEventListener("click", function () { state.annotations.splice(i, 1); commit(); buildAnnotations(); });
            return card;
        }));
    }
    function renderInputs() {
        types = {}; cm.getTypes().forEach(function (tp) { types[tp.key] = tp; });
        const rows = rowsFor(state.chartType, types[state.chartType] || {});
        Object.keys(rows).forEach(function (id) { const el = $(id); if (el) el.classList.toggle("d-none", !rows[id]); });
        buildAnnotations();
        const area = $("dataForm"), kind = kindOf();
        let form = null;
        if (kind === "func") form = buildFunc();
        else if (kind === "multi") form = buildMulti();
        else if (kind === "graph") form = buildGraph();
        else if (kind === "gauge") form = buildGauge();
        else if (kind === "geo" && !countries) {
            form = piece("data-loading");
            cm.getCountries().then(function (list) { countries = list; renderInputs(); }).catch(function () {});
        } else if (TABLES[kind]) form = buildTable(TABLES[kind]);
        area.replaceChildren.apply(area, form ? [form] : []);
    }

    /* ----- the chart type list (the template's {all} / {popular} / {bar}…) ----- */
    function fillTypes() {
        const sel = $("type"), list = cm.getTypes();
        if (!typesFilled) {
            const item = function (tp) { return { value: tp.key, text: tp.label }; };
            const lists = { all: list.map(item), popular: list.filter(function (tp) { return POPULAR.indexOf(tp.key) >= 0; }).map(item) };
            list.forEach(function (tp) { lists[tp.key] = [item(tp)]; });
            fill(sel, lists);
            typesFilled = true;
        } else Array.prototype.forEach.call(sel.options, function (op) { if (types[op.value]) op.textContent = types[op.value].label; });
        // a chart (e.g. from a project) of a type the list does not offer: shown in the list too
        if (state.chartType && !Array.prototype.some.call(sel.options, function (op) { return op.value === state.chartType; }) && sel.options[0]) {
            const op = sel.options[0].cloneNode(false);
            op.value = state.chartType; op.textContent = (types[state.chartType] || { label: state.chartType }).label;
            sel.appendChild(op);
        }
        sel.value = state.chartType;
    }

    /* ----- the data under the chart ----- */
    function renderChartData() {
        const box = $("chartData");
        if (!app) return;   // drawn again once the texts are there
        let lines;
        try { lines = cm.getDataLines() || []; } catch (e) { lines = []; }
        box.classList.toggle("d-none", !lines.length);
        if (!lines.length) return;
        // as in the saved picture (getColors): the data's own colors, or the chart's background going on under it (the
        // theme's surface the chart is shown on, when it is transparent) and text that reads on it
        const st = cm.getState(), c = cm.getColors();
        box.style.setProperty("--cm-data-bg", c.dataBackground || cm.getTheme().surface);
        box.style.setProperty("--cm-data-fg", c.dataText);
        $("chartDataTitle").textContent = st.dataTitle || t("f_data");
        const holder = $("chartDataLines");
        holder.replaceChildren.apply(holder, lines.map(function (ln) { const s = piece("data-line"); s.textContent = ln; return s; }));
    }

    /* each slider shows its value at the end of its label (as in the other apps) */
    function showRangeValues() {
        document.querySelectorAll('input[type="range"]').forEach(function (el) { const o = $(el.id + "Out"); if (o) o.textContent = new Intl.NumberFormat(document.documentElement.lang || undefined).format(Number(el.value)); });
    }
    document.addEventListener("input", function (e) { if (e.target.type === "range") showRangeValues(); });

    /* ----- the fields from the state ----- */
    function refreshMeta() {
        const s = cm.getState(), th = cm.getTheme(), c = cm.getColors();
        renderChartData();
        $("type").value = s.chartType; $("title").value = s.title; $("dataset").value = s.datasetLabel;
        $("subTitle").value = s.subtitle || "";
        $("tension").value = s.tension != null ? s.tension : 0;
        $("steppedChk").checked = !!s.stepped; $("fillChk").checked = !!s.fill; $("spanGapsChk").checked = !!s.spanGaps;
        $("stackedChk").checked = !!s.stacked; $("logYChk").checked = !!s.logY; $("decimationChk").checked = !!s.decimation;
        $("datalabelsChk").checked = !!s.datalabels; $("zoomChk").checked = !!s.zoom; $("trendlineChk").checked = !!s.trendline; $("crosshairChk").checked = !!s.crosshair;
        $("legendSel").value = s.legend === "off" ? "off" : (s.legendPos || "top");
        $("pointRadius").value = s.pointRadius != null ? s.pointRadius : 3;
        $("lineWidth").value = s.lineWidth != null ? s.lineWidth : 3;
        $("dashedChk").checked = !!s.dashed;
        $("anim").checked = cm.getAnimation();
        $("animDur").value = s.animDuration != null ? s.animDuration : 1000;
        $("animEase").value = s.animEasing || "easeOutQuart";
        showRangeValues();
        if (bgBlock) bgBlock.set(s.bg);
        $("chartColor").value = s.chartColor || ((th.palette && th.palette[0]) || "#4e79a7");
        $("gridColor").value = s.gridColor || "#888888";
        // the colors left unset: those the chart is drawn with (they follow its background, getColors)
        $("titleColor").value = hex6(s.titleColor || c.title);
        $("legendColor").value = hex6(s.legendColor || c.legend);
        $("tickColor").value = hex6(s.tickColor || c.ticks);
        $("dataTextColor").value = hex6(s.dataTextColor || c.dataText);
        $("dataBgColor").value = hex6(s.dataBgColor || c.dataBackground || th.surface || "#ffffff");
        $("data").value = JSON.stringify(s, null, 2);
    }
    function rebuildAll() {
        state = cm.getState();
        $("dataTitle").value = state.dataTitle || t("f_data");
        $("dataTitle").placeholder = t("f_data");
        renderInputs(); fillTypes(); refreshMeta();
    }

    /* the demo chart's title and series name follow the language while the user has not changed them */
    let demo = { title: "Chart", datasetLabel: "Dataset 1" };
    function localizeDemo() {
        const s = cm.getState(), next = { title: cm.t("demo_title"), datasetLabel: cm.t("demo_dataset") };
        if (next.title === "demo_title" || next.datasetLabel === "demo_dataset") return;   // a language without these texts
        const ch = {};
        if (s.title === demo.title) ch.title = next.title;
        if (s.datasetLabel === demo.datasetLabel) ch.datasetLabel = next.datasetLabel;
        demo = next;
        if (Object.keys(ch).length) cm.loadProject(Object.assign(s, ch));
    }
    /* the chart's own texts (the same locales/<lang>.json) and the country names, then the form again */
    function useLocale(code) {
        const warn = function (what) { return function (e) { console.warn("Chart-Maker: " + what + " not loaded —", (e && e.message) || e); }; };
        return Promise.all([
            ChartMaker.loadLocaleJSON(code, new URL(code + ".json", LOCALES).href).catch(warn("locale")),
            ChartMaker.loadCountriesJSON(code, new URL("countries/" + code + ".json", LOCALES).href).catch(warn("countries")),
            cm.getState().chartType === "geo" ? cm.getCountries().catch(function () {}) : Promise.resolve()
        ]).then(function () { cm.setLocale(code); localizeDemo(); countries = null; rebuildAll(); });
    }

    /* the page's light or dark theme: a transparent chart is seen on its surface (chart-maker.css), and the colors left
       unset follow it, on the screen and in the saved pictures (setTheme({ surface })) */
    function followTheme() {
        const v = getComputedStyle($("chart") || document.body).getPropertyValue("--bs-body-bg").trim();
        if (!v || hex6(v) === hex6(cm.getTheme().surface)) return;
        cm.setTheme({ surface: hex6(v) });
        if (app) refreshMeta();                                                          // the color fields show the colors drawn now
    }
    followTheme();
    document.addEventListener("app:theme", function () { setTimeout(followTheme); });
    new MutationObserver(followTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-bs-theme"] });
    renderChartData();

    /* ----- App-Kit: texts, intro, help, journal, project file, autosave, shortcuts, footer ----- */
    app = await createApp({
        slug: "chart-maker", name: APP.name, version: APP.version, base: new URL("./", import.meta.url), lang: o.lang || "en",
        template: o.template || TEMPLATE, mount: o.mount,
        features: { undo: "own" },
        // the project file: { name, version, data: { app: state } } (the form chart-maker.js has always saved)
        state: { get: function () { return cm.projectData(); },
                 set: function (d) { cm.loadProject({ data: d }); state = cm.getState(); renderInputs(); fillTypes(); refreshMeta(); } },
        project: { name: function () { return fileBase() + "-project.json"; },
                   build: function () { return { name: APP.name, version: APP.version, data: cm.projectData() }; },
                   parse: function (d) { return d && d.data && d.data.app ? d.data : null; } },
        work: { get: function () { return { data: cm.projectData() }; },
                restore: function (saved) { cm.loadProject(saved); state = cm.getState(); renderInputs(); fillTypes(); refreshMeta(); } },
        onText: function () { if (ready) useLocale(app.lang()); }   // a language change: the chart's own texts too
    });
    const journal = app.journal;
    function toJournal(e) { journal.add(e.type, function () { return cm.journalText(e); }); }
    cm.getJournal().forEach(toJournal);
    cm.on("log", toJournal);
    journal.onClear(function () { cm.clearJournal(); });
    cm.on("change", function (s) { $("undoBtn").disabled = !s.canUndo; $("redoBtn").disabled = !s.canRedo; });
    cm.on("statechange", function () { refreshMeta(); app.touch(); });   // app.touch(): the autosave
    $("undoBtn").disabled = $("redoBtn").disabled = true;

    /* ----- the settings ----- */
    const on = function (id, ev, fn) { $(id).addEventListener(ev, fn); };
    const setKey = function (id, key, read) { on(id, "change", function (e) { state[key] = read(e.target); commit(); }); };
    const checked = (el) => el.checked, number = (el) => Number(el.value), text = (el) => el.value;
    on("anim", "change", function (e) { cm.setAnimation(e.target.checked); });
    setKey("animDur", "animDuration", number);
    setKey("animEase", "animEasing", text);
    setKey("subTitle", "subtitle", text);
    setKey("tension", "tension", number);
    [["steppedChk", "stepped"], ["fillChk", "fill"], ["spanGapsChk", "spanGaps"], ["stackedChk", "stacked"], ["logYChk", "logY"], ["decimationChk", "decimation"],
     ["datalabelsChk", "datalabels"], ["dashedChk", "dashed"], ["zoomChk", "zoom"], ["trendlineChk", "trendline"], ["crosshairChk", "crosshair"]]
        .forEach(function (p) { setKey(p[0], p[1], checked); });
    setKey("pointRadius", "pointRadius", number);
    setKey("lineWidth", "lineWidth", number);
    on("legendSel", "change", function (e) {
        const v = e.target.value;
        state.legend = v === "off" ? "off" : "on";
        state.legendPos = v === "off" ? (state.legendPos || "top") : v;
        commit();
    });
    on("addAnnBtn", "click", function () {
        if (!state.annotations) state.annotations = [];
        state.annotations.push({ type: "line", axis: "y", value: 0, value2: 0, label: "", color: "#e15759" });
        commit(); buildAnnotations();
    });
    on("type", "change", function (e) { state.chartType = e.target.value; renderInputs(); commit(); cm.log("j_type", "action", cm.t("type_" + e.target.value)); });
    setKey("title", "title", text);
    setKey("dataset", "datasetLabel", text);
    on("dataTitle", "change", function (e) { state.dataTitle = e.target.value; commit(); renderChartData(); });
    // the chart's colors ("" = the theme's)
    ["chartColor", "gridColor", "titleColor", "legendColor", "tickColor"].forEach(function (id) { setKey(id, id, text); });
    ["dataTextColor", "dataBgColor"].forEach(function (id) { on(id, "change", function (e) { state[id] = e.target.value; commit(); renderChartData(); }); });
    on("colorsReset", "click", function () {
        ["chartColor", "gridColor", "titleColor", "legendColor", "tickColor", "dataTextColor", "dataBgColor"].forEach(function (k) { state[k] = ""; });
        refreshMeta(); commit(); renderChartData();
    });
    // a table (CSV) as the data of the chart type: columns in the order of its data form (ChartMaker.dataFromCSV)
    on("csvBtn", "click", function () { $("csvFile").click(); });
    on("csvFile", "change", async function () {
        const f = this.files[0]; this.value = "";
        if (!f) return;
        try { state = Object.assign(cm.getState(), ChartMaker.dataFromCSV(await f.text(), cm.getType())); commit(); renderInputs(); refreshMeta(); cm.log("j_csv", "action", f.name); }
        catch (err) { cm.log("j_csv_err", "error", f.name); }
    });
    on("applyData", "click", function () {
        try { state = Object.assign(cm.getState(), JSON.parse($("data").value)); commit(); renderInputs(); fillTypes(); refreshMeta(); }
        catch (err) { $("msg").textContent = "JSON: " + err.message; }
    });
    // undo / redo: the chart engine's own history
    on("undoBtn", "click", function () { cm.undo(); state = cm.getState(); renderInputs(); fillTypes(); refreshMeta(); cm.log("j_undo", "action"); });
    on("redoBtn", "click", function () { cm.redo(); state = cm.getState(); renderInputs(); fillTypes(); refreshMeta(); cm.log("j_redo", "action"); });
    // Ctrl+Z / Ctrl+Y (Ctrl+Shift+Z); in text fields they stay with the field. Ctrl+S / Ctrl+O / Ctrl+J: App-Kit
    document.addEventListener("keydown", function (e) {
        if (!(e.ctrlKey || e.metaKey) || e.altKey || (e.code !== "KeyZ" && e.code !== "KeyY") || document.querySelector(".modal.show")) return;
        const el = e.target;
        if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
        e.preventDefault();
        const b = $(e.code === "KeyY" || e.shiftKey ? "redoBtn" : "undoBtn");
        if (!b.disabled) b.click();
    });

    /* the chart's background: the shared "Background" block (mountBackground, image-forge_ui.js), the same in every app */
    mountBackground($("bgBlock"), {
        value: cm.getState().bg,
        pictureSize: function () { const c = document.querySelector("#chart canvas"); return c ? { width: c.width, height: c.height } : null; },
        onChange: function (bg) { state.bg = bg; commit(); refreshMeta(); cm.log("bg_title", "action"); }
    }).then(function (b) { bgBlock = b; b.set(cm.getState().bg); });

    /* Saving the picture: the shared "Processing and saving" block (mountSaveBlock, image-forge_ui.js), mounted when the
       Export window first opens. The chart is given with its own background only ("Transparent" stays transparent), so the
       block's "Background" decides what goes under it; it is drawn at the size asked for; SVG (vector) is the chart's own. */
    const fileBase = function () { return saveBlock ? (saveBlock.getState().name || "chart") : "chart"; };
    async function ensureSaveBlock() {
        if (saveBlock) { saveBlock.refresh(); return; }
        const withData = () => $("expData").checked;
        saveBlock = await mountSaveBlock($("saveBlock"), {
            /* the chart may still be on its way (its type's library loading): the picture waits for it (whenReady) */
            render: async function (size) { await cm.whenReady(); return cm.renderImage({ width: size ? size.width : 0, height: size ? size.height : 0, includeData: withData(), transparent: true }); },
            naturalSize: function () { try { const c = cm.renderImage({ includeData: withData() }); return { width: c.width, height: c.height }; } catch (e) { return null; } },
            vector: { svg: function () { return cm.svgString({ includeData: withData(), transparent: true }); } },
            name: "chart",
            // a transparent chart is seen on the theme's surface (its colors left unset follow it): a JPEG / PDF gets it under
            surface: function () { return hex6(cm.getTheme().surface); },
            // the chart's own background: the block's Background is the same one as in the settings
            background: {
                get: function () { return cm.getState().bg; },
                set: function (bg, final) { if (!final) return; state.bg = bg; commit(); refreshMeta(); if (bgBlock) bgBlock.set(bg); cm.log("bg_title", "action"); }
            },
            onSaved: function (r) { cm.log("j_export_img", "action", r.format.toUpperCase()); },
            log: function (level, msg) { if (level === "error") cm.log(msg, "error"); }
        });
    }
    on("exportModal", "show.bs.modal", ensureSaveBlock);
    on("expData", "change", function () { if (saveBlock) saveBlock.refresh(); });
    on("print", "click", function () { cm.printChart({ filename: fileBase(), includeData: $("expData").checked }); });

    // every color field (now and added later) is the shared color picker, never the browser's own dialog
    autoEnhance();
    await useLocale(app.lang());
    ready = true;
    cm.log("f_type", "action", cm.t("type_" + cm.getState().chartType));
    return app;
}

/* this module: the library (all of it, by name and in the default export) and the app's interface: init() and the
   color fields' helpers autoEnhance / enhanceColorInput */
const ChartMakerUI = Object.assign({ init: init, autoEnhance: autoEnhance, enhanceColorInput: enhanceColorInput }, ChartMaker);
export default ChartMakerUI;
export { init, autoEnhance, enhanceColorInput };
export * from "./chart-maker.js";
