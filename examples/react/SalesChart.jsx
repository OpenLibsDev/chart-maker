import { useEffect, useRef } from "react";
import ChartMaker from "@openlibsdev/chart-maker";

const SALES = [{ label: "Q1", value: 12 }, { label: "Q2", value: 19 }, { label: "Q3", value: 15 }, { label: "Q4", value: 22 }];

export default function SalesChart({ type = "bar", title = "Sales", data = SALES }) {
  const box = useRef(null);
  const chart = useRef(null);

  // create the chart once, free it when the component goes away
  useEffect(() => {
    chart.current = ChartMaker.create(box.current);
    return () => { chart.current.destroy(); chart.current = null; };
  }, []);

  // give the chart the new props
  useEffect(() => {
    const c = chart.current;
    c.setState({ ...c.getState(), chartType: type, title, lv: data });
  }, [type, title, data]);

  return (
    <>
      <div ref={box} style={{ height: 320 }} />
      <button onClick={() => chart.current.exportImage({ format: "png", filename: "sales", scale: 2 })}>
        Download PNG
      </button>
    </>
  );
}
