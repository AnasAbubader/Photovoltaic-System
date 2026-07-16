import React from "react";
import Chart from "chart.js/auto";
import { Line } from "react-chartjs-2";
import style from "./component.module.css";

const LineChart = ({ title, powerpeak, num }) => {
  let labels = [];
  let data = [];

  for (let y = 1; y <= 30; y++) {
    labels.push("Day " + y);
  }

  for (let x = 0; x < num; x++) {
    data.push(powerpeak * 12 * 1);
  }

  return (
    <p className={style.chart}>
      <Line
        data={{
          labels,
          datasets: [
            {
              label: `${title}`,
              data: num < 1 ? [powerpeak * 12 * num] : data,
              fill: false,
              borderColor: "rgb(75, 192, 192)",
              tension: 0.1,
            },
          ],
        }}
      />
    </p>
  );
};

export default LineChart;
