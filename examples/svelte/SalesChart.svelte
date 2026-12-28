<script>
  import ChartMaker from "@openlibsdev/chart-maker";

  const SALES = [{ label: "Q1", value: 12 }, { label: "Q2", value: 19 }, { label: "Q3", value: 15 }, { label: "Q4", value: 22 }];
  let { type = "bar", title = "Sales", data = SALES } = $props();
  let box;
  let chart = $state.raw(null);   // the chart object as it is, not a proxy

  // create the chart once, free it when the component goes away
  $effect(() => {
    const c = ChartMaker.create(box);
    chart = c;
    return () => { c.destroy(); chart = null; };
  });

  // give the chart the new props
  $effect(() => {
    if (chart) chart.setState({ ...chart.getState(), chartType: type, title, lv: $state.snapshot(data) });
  });
</script>

<div bind:this={box} style="height: 320px"></div>
<button onclick={() => chart.exportImage({ format: "png", filename: "sales", scale: 2 })}>Download PNG</button>
