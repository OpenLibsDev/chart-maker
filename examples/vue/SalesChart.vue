<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import ChartMaker from "@openlibsdev/chart-maker";

const props = defineProps({
  type: { type: String, default: "bar" },
  title: { type: String, default: "Sales" },
  data: { type: Array, default: () => [{ label: "Q1", value: 12 }, { label: "Q2", value: 19 }, { label: "Q3", value: 15 }, { label: "Q4", value: 22 }] },
});
const box = ref(null);
let chart = null;

// give the chart the props
function update() {
  chart.setState({ ...chart.getState(), chartType: props.type, title: props.title, lv: props.data });
}

// create the chart once, free it when the component goes away
onMounted(() => { chart = ChartMaker.create(box.value); update(); });
onBeforeUnmount(() => { chart.destroy(); chart = null; });
watch(() => [props.type, props.title, props.data], update);
</script>

<template>
  <div ref="box" style="height: 320px" />
  <button @click="chart.exportImage({ format: 'png', filename: 'sales', scale: 2 })">Download PNG</button>
</template>
