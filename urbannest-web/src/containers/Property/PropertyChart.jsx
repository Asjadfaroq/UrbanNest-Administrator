import { Card, CardContent } from "@mui/material";
import React from "react";
import { Doughnut } from "react-chartjs-2";

const PropertyChart = (props) => {
  const data = {
    labels: ["Residential", "Commercial", "Plots"],
    datasets: [
      {
        data: [300, 200, 100],
        backgroundColor: [
          "rgba(128,128,128,0.7)",
          "rgba(128,128,128,0.5)",
          "rgba(128,128,128,0.3)",
        ], // Shades of grey
        hoverBackgroundColor: [
          "rgba(128,128,128,0.7)",
          "rgba(128,128,128,0.5)",
          "rgba(128,128,128,0.3)",
        ],
      },
    ],
  };

  // Options for the chart
  const options = {
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <>
      <Card {...props}>
        <CardContent>
          <div style={{ height: "39vh" }}>
            <Doughnut data={data} options={options} />
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default PropertyChart;
